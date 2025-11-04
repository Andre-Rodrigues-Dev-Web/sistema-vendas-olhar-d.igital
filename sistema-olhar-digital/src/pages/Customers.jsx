import styled from 'styled-components'
import { useState } from 'react'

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
`

const Table = styled.table`
  width: 100%; border-collapse: collapse; margin-top: 8px;
  th, td { border-bottom: 1px solid ${({ theme }) => theme.colors.border }; padding: 8px; text-align: left; word-break: break-word; }
  th { color: ${({ theme }) => theme.colors.muted }; font-weight: 600; }
  min-width: 720px;
  @media (max-width: 640px) { th, td { font-size: 12px; } }
`

const Filters = styled.div`
  display: flex; gap: 8px; flex-wrap: wrap; margin: 8px 0;
  input, select { padding: 8px 12px; border: 1px solid #e5e7eb; border-radius: 8px; }
`

export default function Customers() {
  const [list, setList] = useState([
    { name: 'Ana Silva', email: 'ana@exemplo.com', phone: '(11) 90000-0000', city: 'São Paulo' },
    { name: 'Bruno Souza', email: 'bruno@exemplo.com', phone: '(21) 98888-1111', city: 'Rio de Janeiro' },
  ])
  const [form, setForm] = useState({ name: '', email: '', phone: '', city: '' })
  const [q, setQ] = useState('')
  const [cityFilter, setCityFilter] = useState('')

  const addCustomer = (e) => {
    e.preventDefault()
    if (!form.name) return
    setList([...list, form])
    setForm({ name: '', email: '', phone: '', city: '' })
  }

  return (
    <div>
      <h2>Clientes</h2>
      <Card>
        <form onSubmit={addCustomer}>
          <Row>
            <Field>
              <label>Nome</label>
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            </Field>
            <Field>
              <label>E-mail</label>
              <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </Field>
          </Row>
          <Row>
            <Field>
              <label>Telefone</label>
              <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </Field>
            <Field>
              <label>Cidade</label>
              <input value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
            </Field>
          </Row>
          <button type="submit" className="save">Salvar</button>
        </form>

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
              {list.filter(c => {
                const qtrim = q.trim().toLowerCase()
                const matchesQ = qtrim === '' || c.name.toLowerCase().includes(qtrim) || c.email.toLowerCase().includes(qtrim) || c.phone.toLowerCase().includes(qtrim)
                const matchesCity = cityFilter.trim() === '' || c.city.toLowerCase().includes(cityFilter.trim().toLowerCase())
                return matchesQ && matchesCity
              }).map((c, i) => (
                <tr key={i}><td>{c.name}</td><td>{c.email}</td><td>{c.phone}</td><td>{c.city}</td></tr>
              ))}
            </tbody>
          </Table>
        </TableWrap>
      </Card>
    </div>
  )
}