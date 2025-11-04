import styled from 'styled-components'
import { useState } from 'react'
import { Button } from '../components/ui/Button'

const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px; padding: 16px; max-width: 900px;
`

const Row = styled.div`
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 12px;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`

const Field = styled.div`
  display: flex; flex-direction: column; gap: 6px;
  label { color: ${({ theme }) => theme.colors.muted }; }
  input { background: #f7f7f7; border: 1px solid ${({ theme }) => theme.colors.border}; color: ${({ theme }) => theme.colors.text}; padding: 10px; border-radius: 8px; }
`

const TableWrap = styled.div`
  width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; margin-top: 12px;
  @media (max-width: 768px) { display: none; }
`

const Table = styled.table`
  width: 100%; border-collapse: collapse; margin-top: 8px;
  th, td { border-bottom: 1px solid ${({ theme }) => theme.colors.border}; padding: 8px; text-align: left; word-break: break-word; }
  th { color: ${({ theme }) => theme.colors.muted }; font-weight: 600; }
  min-width: 640px;
  @media (max-width: 640px) { th, td { font-size: 12px; } }
`

const Filters = styled.div`
  display: flex; gap: 8px; flex-wrap: wrap; margin: 8px 0;
  input, select { padding: 8px 12px; border: 1px solid #e5e7eb; border-radius: 8px; }
  @media (max-width: 640px) {
    width: 100%;
    input, select { flex: 1 1 100%; width: 100%; }
  }
`

const Actions = styled.div`
  display: flex; align-items: center; justify-content: flex-end; gap: 8px; margin-bottom: 12px;
`

const ModalOverlay = styled.div`
  position: fixed; inset: 0; background: rgba(0,0,0,0.35);
  display: flex; align-items: center; justify-content: center; z-index: 50;
`

const ModalCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 12px;
  width: 720px; max-width: calc(100% - 32px); box-shadow: 0 10px 25px rgba(0,0,0,0.08); padding: 16px;
`

const ModalHeader = styled.div`
  display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px;
  h3 { margin: 0; font-size: 1.1rem; color: ${({ theme }) => theme.colors.text }; }
`

const Helper = styled.div`
  font-size: 0.85rem; color: ${({ error }) => error ? '#b91c1c' : '#6b7280'};
`

const MobileList = styled.div`
  display: none; gap: 10px; margin-top: 12px;
  @media (max-width: 768px) { display: grid; }
`

const SupplierCard = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 12px; padding: 12px;
  background: #fbfbfb; display: grid; gap: 6px; word-break: break-word;
  .name { font-weight: 600; color: ${({ theme }) => theme.colors.text}; }
  .meta { color: ${({ theme }) => theme.colors.muted}; font-size: 0.9rem; }
`

function maskCnpj(raw) {
  const digits = (raw || '').replace(/\D/g, '').slice(0,14)
  const p1 = digits.slice(0, 2)
  const p2 = digits.slice(2, 5)
  const p3 = digits.slice(5, 8)
  const p4 = digits.slice(8, 12)
  const p5 = digits.slice(12, 14)
  let out = ''
  if (p1) out = p1
  if (p2) out = `${p1}.${p2}`
  if (p3) out = `${p1}.${p2}.${p3}`
  if (p4) out = `${p1}.${p2}.${p3}/${p4}`
  if (p5) out = `${p1}.${p2}.${p3}/${p4}-${p5}`
  return out
}

export default function Suppliers() {
  const [list, setList] = useState([
    { name: 'ACME Distribuidora', email: 'contato@acme.com', phone: '(11) 99999-0000', city: 'São Paulo' },
    { name: 'Global Supply', email: 'sales@global.com', phone: '(21) 98888-1111', city: 'Rio de Janeiro' },
  ])
  const [form, setForm] = useState({ name: '', email: '', phone: '', city: '' })
  const [modalOpen, setModalOpen] = useState(false)
  const [cnpj, setCnpj] = useState('')
  const [loadingCnpj, setLoadingCnpj] = useState(false)
  const [cnpjError, setCnpjError] = useState('')
  const [q, setQ] = useState('')
  const [cityFilter, setCityFilter] = useState('')

  const onCnpjChange = async (e) => {
    const raw = e.target.value.replace(/\D/g, '')
    setCnpj(maskCnpj(raw))
    setCnpjError('')
    if (raw.length === 14) {
      await fetchCnpj(raw)
    }
  }

  const fetchCnpj = async (rawDigits) => {
    try {
      setLoadingCnpj(true)
      setCnpjError('')
      const resp = await fetch(`https://brasilapi.com.br/api/cnpj/v1/${rawDigits}`)
      if (!resp.ok) throw new Error('CNPJ não encontrado ou API indisponível')
      const data = await resp.json()
      setForm(prev => ({
        ...prev,
        name: data?.nome_fantasia || data?.razao_social || prev.name,
        email: data?.email || prev.email,
        phone: data?.telefone || prev.phone,
        city: data?.municipio || prev.city,
      }))
    } catch (err) {
      setCnpjError(err.message || 'Falha ao consultar CNPJ')
    } finally {
      setLoadingCnpj(false)
    }
  }

  const addSupplier = (e) => {
    e.preventDefault()
    if (!form.name) return
    setList([...list, form])
    setForm({ name: '', email: '', phone: '', city: '' })
    setCnpj('')
    setCnpjError('')
    setModalOpen(false)
  }

  const visible = list.filter(s => {
    const qtrim = q.trim().toLowerCase()
    const matchesQ = qtrim === '' || s.name.toLowerCase().includes(qtrim) || s.email.toLowerCase().includes(qtrim) || s.phone.toLowerCase().includes(qtrim)
    const matchesCity = cityFilter.trim() === '' || s.city.toLowerCase().includes(cityFilter.trim().toLowerCase())
    return matchesQ && matchesCity
  })

  return (
    <div>
      <h2>Cadastro de Fornecedores</h2>
      <Actions>
        <Button $size="sm" onClick={() => setModalOpen(true)}>Novo Fornecedor</Button>
      </Actions>

      {modalOpen && (
        <ModalOverlay onClick={() => setModalOpen(false)}>
          <ModalCard onClick={e => e.stopPropagation()}>
            <ModalHeader>
              <h3>Novo Fornecedor</h3>
              <Button $variant="ghost" $size="sm" onClick={() => setModalOpen(false)}>Fechar</Button>
            </ModalHeader>
            <form onSubmit={addSupplier}>
              <Row>
                <Field>
                  <label>CNPJ</label>
                  <input name="cnpj" value={cnpj} onChange={onCnpjChange} placeholder="00.000.000/0000-00" />
                  <Helper error={!!cnpjError}>
                    {loadingCnpj ? 'Consultando CNPJ...' : (cnpjError || 'Digite o CNPJ para buscar dados')}
                  </Helper>
                </Field>
                <Field>
                  <label>Nome</label>
                  <input name="name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Razão social ou fantasia" required />
                </Field>
              </Row>
              <Row>
                <Field>
                  <label>E-mail</label>
                  <input name="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="email@fornecedor.com" />
                </Field>
                <Field>
                  <label>Telefone</label>
                  <input name="phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="(11) 99999-9999" />
                </Field>
              </Row>
              <Row>
                <Field>
                  <label>Cidade</label>
                  <input name="city" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} placeholder="Cidade" />
                </Field>
                <div />
              </Row>
              <div style={{ display:'flex', justifyContent:'flex-end', gap:8 }}>
                <Button type="button" $variant="secondary" $size="sm" onClick={() => setModalOpen(false)}>Cancelar</Button>
                <Button type="submit" $size="sm">Salvar</Button>
              </div>
            </form>
          </ModalCard>
        </ModalOverlay>
      )}

      <Card>
        <Filters>
          <input
            placeholder="Buscar por nome, e-mail ou telefone"
            value={q}
            onChange={e => setQ(e.target.value)}
            style={{ flex: '1 1 240px' }}
          />
          <input placeholder="Cidade" value={cityFilter} onChange={e => setCityFilter(e.target.value)} style={{ width: 180 }} />
        </Filters>
        <TableWrap>
          <Table>
            <thead>
              <tr><th>Nome</th><th>E-mail</th><th>Telefone</th><th>Cidade</th></tr>
            </thead>
            <tbody>
              {visible.map((s, i) => (
                <tr key={i}><td>{s.name}</td><td>{s.email}</td><td>{s.phone}</td><td>{s.city}</td></tr>
              ))}
            </tbody>
          </Table>
        </TableWrap>
        <MobileList>
          {visible.map((s, i) => (
            <SupplierCard key={i}>
              <div className="name">{s.name}</div>
              <div className="meta">{s.email || '—'}</div>
              <div className="meta">{s.phone || '—'}</div>
              <div className="meta">{s.city || '—'}</div>
            </SupplierCard>
          ))}
        </MobileList>
      </Card>
    </div>
  )
}