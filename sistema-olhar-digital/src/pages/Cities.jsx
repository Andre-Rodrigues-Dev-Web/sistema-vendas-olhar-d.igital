import { useState } from 'react'
import { Card, Row, Field, Actions, Filters, TableWrap, Table, Button } from './Cities.styles'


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