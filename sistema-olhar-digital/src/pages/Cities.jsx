import styled from 'styled-components'
import { useState } from 'react'

const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px; padding: 16px; max-width: 900px;
`

const Row = styled.div`
  display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 12px; margin-bottom: 12px;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`

const Field = styled.div`
  display: flex; flex-direction: column; gap: 6px;
  label { color: ${({ theme }) => theme.colors.muted }; }
  input, select { background: #f7f7f7; border: 1px solid ${({ theme }) => theme.colors.border}; color: ${({ theme }) => theme.colors.text}; padding: 10px; border-radius: 8px; }
`

const Actions = styled.div`
  display: flex; justify-content: flex-end; gap: 8px; margin-top: 8px;
`

const Filters = styled.div`
  display: flex; gap: 8px; flex-wrap: wrap; margin: 8px 0;
  input, select { padding: 8px 12px; border: 1px solid #e5e7eb; border-radius: 8px; }
`

const TableWrap = styled.div`
  width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; margin-top: 12px;
`

const Table = styled.table`
  width: 100%; border-collapse: collapse; margin-top: 8px;
  th, td { border-bottom: 1px solid ${({ theme }) => theme.colors.border }; padding: 8px; text-align: left; word-break: break-word; }
  th { color: ${({ theme }) => theme.colors.muted }; font-weight: 600; }
  min-width: 640px;
  @media (max-width: 640px) { th, td { font-size: 12px; } }
`

const Button = styled.button`
  padding: 8px 12px; border-radius: 8px; border: 1px solid ${({ theme }) => theme.colors.border}; cursor: pointer;
  background: ${({ $variant }) => $variant === 'primary' ? '#22c55e' : '#f3f4f6'};
  color: ${({ $variant }) => $variant === 'primary' ? '#0b3b1f' : '#111827'};
`

export default function Cities() {
  const [form, setForm] = useState({ city: '', ddd: '', uf: '' })
  const [list, setList] = useState([
    { city: 'Belo Horizonte', ddd: '31', uf: 'MG' },
    { city: 'Uberlândia', ddd: '34', uf: 'MG' },
    { city: 'Juiz de Fora', ddd: '32', uf: 'MG' },
  ])
  const [q, setQ] = useState('')
  const [dddFilter, setDddFilter] = useState('')
  const [ufFilter, setUfFilter] = useState('')

  const addCity = (e) => {
    e.preventDefault()
    if (!form.city || !form.ddd || !form.uf) return
    setList(prev => [...prev, form])
    setForm({ city: '', ddd: '', uf: '' })
  }

  const filtered = list.filter(c => {
    const qtrim = q.trim().toLowerCase()
    const matchQ = qtrim === '' || c.city.toLowerCase().includes(qtrim)
    const matchDDD = dddFilter.trim() === '' || c.ddd === dddFilter.trim()
    const matchUF = ufFilter.trim() === '' || c.uf.toLowerCase() === ufFilter.trim().toLowerCase()
    return matchQ && matchDDD && matchUF
  })

  return (
    <div>
      <h2>Cidades, DDDs e Estado</h2>
      <Card>
        <form onSubmit={addCity}>
          <Row>
            <Field>
              <label>Cidade</label>
              <input value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} required />
            </Field>
            <Field>
              <label>DDD</label>
              <input value={form.ddd} onChange={e => setForm({ ...form, ddd: e.target.value })} placeholder="Ex: 31" required />
            </Field>
            <Field>
              <label>Estado (UF)</label>
              <input value={form.uf} onChange={e => setForm({ ...form, uf: e.target.value })} placeholder="Ex: MG" required />
            </Field>
          </Row>
          <Actions>
            <Button type="button" onClick={() => setForm({ city: '', ddd: '', uf: '' })}>Limpar</Button>
            <Button type="submit" $variant="primary">Salvar</Button>
          </Actions>
        </form>
        <Filters>
          <input placeholder="Buscar cidade" value={q} onChange={e => setQ(e.target.value)} style={{ flex: '1 1 240px' }} />
          <input placeholder="DDD" value={dddFilter} onChange={e => setDddFilter(e.target.value)} style={{ width: 120 }} />
          <input placeholder="UF" value={ufFilter} onChange={e => setUfFilter(e.target.value)} style={{ width: 120 }} />
        </Filters>
        <TableWrap>
          <Table>
            <thead>
              <tr><th>Cidade</th><th>DDD</th><th>Estado (UF)</th></tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => (
                <tr key={i}><td>{c.city}</td><td>{c.ddd}</td><td>{c.uf}</td></tr>
              ))}
            </tbody>
          </Table>
        </TableWrap>
      </Card>
    </div>
  )
}