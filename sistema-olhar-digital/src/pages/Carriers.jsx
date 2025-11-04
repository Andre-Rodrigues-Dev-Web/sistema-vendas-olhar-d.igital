import styled from 'styled-components'
import { useState } from 'react'

const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px; padding: 16px; max-width: 980px;
`

const Grid = styled.div`
  display: grid; grid-template-columns: 1fr; gap: 16px;
  @media (min-width: 900px) { grid-template-columns: 1fr 1fr; }
`

const Field = styled.div`
  display: flex; flex-direction: column; gap: 6px;
  label { color: ${({ theme }) => theme.colors.muted }; }
  input, select { background: #f7f7f7; border: 1px solid ${({ theme }) => theme.colors.border}; color: ${({ theme }) => theme.colors.text}; padding: 10px; border-radius: 8px; }
`

const Actions = styled.div`
  display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px;
`

const TableWrap = styled.div`
  width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch;
`

const Table = styled.table`
  width: 100%; border-collapse: collapse; margin-top: 8px;
  th, td { border-bottom: 1px solid ${({ theme }) => theme.colors.border }; padding: 8px; text-align: left; }
  th { color: ${({ theme }) => theme.colors.muted }; font-weight: 600; }
  min-width: 680px;
`

const Button = styled.button`
  padding: 8px 12px; border-radius: 8px; border: 1px solid ${({ theme }) => theme.colors.border}; cursor: pointer;
  background: ${({ $variant }) => $variant === 'primary' ? '#22c55e' : '#f3f4f6'};
  color: ${({ $variant }) => $variant === 'primary' ? '#0b3b1f' : '#111827'};
`

export default function Carriers() {
  const [carrierForm, setCarrierForm] = useState({ name: '', basePricePerKg: '8.90', minDays: '2', maxDays: '8' })
  const [carriers, setCarriers] = useState([
    { name: 'Correios', basePricePerKg: 9.5, minDays: 3, maxDays: 10 },
    { name: 'Transportadora Minas', basePricePerKg: 7.9, minDays: 2, maxDays: 6 },
  ])

  const addCarrier = (e) => {
    e.preventDefault()
    if (!carrierForm.name) return
    const data = {
      name: carrierForm.name,
      basePricePerKg: parseFloat(carrierForm.basePricePerKg || '0'),
      minDays: parseInt(carrierForm.minDays || '0'),
      maxDays: parseInt(carrierForm.maxDays || '0'),
    }
    setCarriers(prev => [...prev, data])
    setCarrierForm({ name: '', basePricePerKg: '8.90', minDays: '2', maxDays: '8' })
  }

  const [calc, setCalc] = useState({ originCep: '', destCep: '', weightKg: '1', carrierName: '' })
  const [calcResult, setCalcResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchCep = async (cep) => {
    // ViaCEP: API brasileira gratuita para consulta de CEP
    const clean = (cep || '').replace(/\D/g, '')
    if (clean.length !== 8) throw new Error('CEP inválido')
    const res = await fetch(`https://viacep.com.br/ws/${clean}/json/`)
    const json = await res.json()
    if (json.erro) throw new Error('CEP não encontrado')
    return json // { uf, localidade, ibge, ddd, ... }
  }

  const estimatePrice = (base, kg, sameUF, sameCity) => {
    const weight = Math.max(0.1, parseFloat(kg || '0'))
    const regionFactor = sameCity ? 0.9 : (sameUF ? 1.0 : 1.25)
    // simples cálculo: preço base por kg * fator regional + taxa fixa
    const price = base * weight * regionFactor + 6.9
    return Math.round(price * 100) / 100
  }

  const runCalc = async (e) => {
    e.preventDefault()
    try {
      setLoading(true); setError(''); setCalcResult(null)
      const selCarrier = carriers.find(c => c.name === calc.carrierName) || carriers[0]
      const [orig, dest] = await Promise.all([fetchCep(calc.originCep), fetchCep(calc.destCep)])
      const sameUF = orig.uf === dest.uf
      const sameCity = (orig.localidade || '').toLowerCase() === (dest.localidade || '').toLowerCase()
      const price = estimatePrice(selCarrier.basePricePerKg, calc.weightKg, sameUF, sameCity)
      const eta = `${selCarrier.minDays}-${selCarrier.maxDays} dias`
      setCalcResult({ price, eta, origin: orig, dest })
    } catch (err) {
      setError(err.message || 'Erro ao calcular')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h2>Transportadoras e Frete</h2>

      <Card>
        <h3>Cadastrar transportadora</h3>
        <form onSubmit={addCarrier}>
          <Grid>
            <Field>
              <label>Nome</label>
              <input value={carrierForm.name} onChange={e => setCarrierForm({ ...carrierForm, name: e.target.value })} required />
            </Field>
            <Field>
              <label>Preço base por Kg (R$)</label>
              <input type="number" step="0.01" value={carrierForm.basePricePerKg} onChange={e => setCarrierForm({ ...carrierForm, basePricePerKg: e.target.value })} required />
            </Field>
            <Field>
              <label>Prazo mínimo (dias)</label>
              <input type="number" value={carrierForm.minDays} onChange={e => setCarrierForm({ ...carrierForm, minDays: e.target.value })} required />
            </Field>
            <Field>
              <label>Prazo máximo (dias)</label>
              <input type="number" value={carrierForm.maxDays} onChange={e => setCarrierForm({ ...carrierForm, maxDays: e.target.value })} required />
            </Field>
          </Grid>
          <Actions>
            <Button type="button" onClick={() => setCarrierForm({ name: '', basePricePerKg: '8.90', minDays: '2', maxDays: '8' })}>Limpar</Button>
            <Button type="submit" $variant="primary">Salvar</Button>
          </Actions>
        </form>
      </Card>

      <Card style={{ marginTop: 16 }}>
        <h3>Transportadoras cadastradas</h3>
        <TableWrap>
          <Table>
            <thead>
              <tr><th>Nome</th><th>Preço base / Kg</th><th>Prazos (dias)</th></tr>
            </thead>
            <tbody>
              {carriers.map((c, i) => (
                <tr key={i}><td>{c.name}</td><td>R$ {c.basePricePerKg.toFixed(2)}</td><td>{c.minDays}-{c.maxDays}</td></tr>
              ))}
            </tbody>
          </Table>
        </TableWrap>
      </Card>

      <Card style={{ marginTop: 16 }}>
        <h3>Calcular frete (ViaCEP)</h3>
        <form onSubmit={runCalc}>
          <Grid>
            <Field>
              <label>CEP origem</label>
              <input placeholder="Ex: 30130-010" value={calc.originCep} onChange={e => setCalc({ ...calc, originCep: e.target.value })} required />
            </Field>
            <Field>
              <label>CEP destino</label>
              <input placeholder="Ex: 38400-100" value={calc.destCep} onChange={e => setCalc({ ...calc, destCep: e.target.value })} required />
            </Field>
            <Field>
              <label>Peso (Kg)</label>
              <input type="number" step="0.01" value={calc.weightKg} onChange={e => setCalc({ ...calc, weightKg: e.target.value })} required />
            </Field>
            <Field>
              <label>Transportadora</label>
              <select value={calc.carrierName} onChange={e => setCalc({ ...calc, carrierName: e.target.value })}>
                <option value="">(padrão)</option>
                {carriers.map((c, i) => (<option key={i} value={c.name}>{c.name}</option>))}
              </select>
            </Field>
          </Grid>
          <Actions>
            <Button type="submit" $variant="primary" disabled={loading}>{loading ? 'Calculando...' : 'Calcular'}</Button>
            <Button type="button" onClick={() => { setCalc({ originCep: '', destCep: '', weightKg: '1', carrierName: '' }); setCalcResult(null); setError('') }}>Limpar</Button>
          </Actions>
        </form>
        {error && <p style={{ color: '#b91c1c' }}>{error}</p>}
        {calcResult && (
          <div style={{ marginTop: 12 }}>
            <p><strong>Preço estimado:</strong> R$ {calcResult.price.toFixed(2)} | <strong>Prazos:</strong> {calcResult.eta}</p>
            <p><strong>Origem:</strong> {calcResult.origin.localidade}/{calcResult.origin.uf} · CEP {calcResult.origin.cep} · DDD {calcResult.origin.ddd}</p>
            <p><strong>Destino:</strong> {calcResult.dest.localidade}/{calcResult.dest.uf} · CEP {calcResult.dest.cep} · DDD {calcResult.dest.ddd}</p>
          </div>
        )}
      </Card>
    </div>
  )
}