import { useState } from 'react'
import { Button, IconButton } from '../components/ui/Button'
import { FiPlus, FiEdit } from 'react-icons/fi'
import { Card, Row, Field, TableWrap, Table, Filters, ActionsBar, ModalOverlay, ModalCard, ModalHeader } from './Customers.styles'


export default function Customers() {
  const [list, setList] = useState([
    { name: 'Ana Silva', email: 'ana@exemplo.com', phone: '(11) 90000-0000', city: 'São Paulo', canNote: true, canBoleto: true },
    { name: 'Bruno Souza', email: 'bruno@exemplo.com', phone: '(21) 98888-1111', city: 'Rio de Janeiro', canNote: false, canBoleto: true },
  ])
  const [form, setForm] = useState({ name: '', email: '', phone: '', city: '', canNote: false, canBoleto: false })
  const [q, setQ] = useState('')
  const [cityFilter, setCityFilter] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingIndex, setEditingIndex] = useState(null)

  const openNew = () => {
    setEditingIndex(null)
    setForm({ name: '', email: '', phone: '', city: '', canNote: false, canBoleto: false })
    setModalOpen(true)
  }

  const openEdit = (idx) => {
    setEditingIndex(idx)
    setForm(list[idx])
    setModalOpen(true)
  }

  const saveCustomer = () => {
    if (!form.name) return
    if (editingIndex === null) {
      setList(prev => [...prev, form])
    } else {
      setList(prev => prev.map((c, i) => i === editingIndex ? form : c))
    }
    setModalOpen(false)
    setEditingIndex(null)
    setForm({ name: '', email: '', phone: '', city: '', canNote: false, canBoleto: false })
  }

  return (
    <div>
      <h2>Clientes</h2>
      <Card>
        <ActionsBar>
          <Button onClick={openNew}><FiPlus />&nbsp;Novo cliente</Button>
          <div style={{ flex: 1 }} />
        </ActionsBar>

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
              <tr><th>Nome</th><th>E-mail</th><th>Telefone</th><th>Cidade</th><th>Pode anotar</th><th>Boleto</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {list.filter(c => {
                const qtrim = q.trim().toLowerCase()
                const matchesQ = qtrim === '' || c.name.toLowerCase().includes(qtrim) || c.email.toLowerCase().includes(qtrim) || c.phone.toLowerCase().includes(qtrim)
                const matchesCity = cityFilter.trim() === '' || c.city.toLowerCase().includes(cityFilter.trim().toLowerCase())
                return matchesQ && matchesCity
              }).map((c, i) => (
                <tr key={i}>
                  <td>{c.name}</td>
                  <td>{c.email}</td>
                  <td>{c.phone}</td>
                  <td>{c.city}</td>
                  <td>{c.canNote ? 'Sim' : 'Não'}</td>
                  <td>{c.canBoleto ? 'Sim' : 'Não'}</td>
                  <td>
                    <IconButton title="Editar" onClick={() => openEdit(i)} $variant="ghost"><FiEdit /></IconButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </TableWrap>

        {modalOpen && (
          <ModalOverlay onClick={() => setModalOpen(false)}>
            <ModalCard onClick={e => e.stopPropagation()}>
              <ModalHeader>
                <h3>{editingIndex === null ? 'Novo cliente' : `Editar cliente · ${form.name || ''}`}</h3>
                <Button $variant="ghost" $size="sm" onClick={() => setModalOpen(false)}>Fechar</Button>
              </ModalHeader>
              <div style={{ display: 'grid', gap: 12 }}>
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
                <div style={{ display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap: 12 }}>
                  <label style={{ display:'flex', alignItems:'center', gap:8 }}>
                    <input type="checkbox" checked={form.canNote} onChange={e => setForm({ ...form, canNote: e.target.checked })} />
                    Pode anotar
                  </label>
                  <label style={{ display:'flex', alignItems:'center', gap:8 }}>
                    <input type="checkbox" checked={form.canBoleto} onChange={e => setForm({ ...form, canBoleto: e.target.checked })} />
                    Pode pagar por boleto
                  </label>
                </div>
              </div>
              <div style={{ display:'flex', justifyContent:'flex-end', gap:8, marginTop: 12 }}>
                <Button $variant="secondary" $size="sm" onClick={() => setModalOpen(false)}>Cancelar</Button>
                <Button $size="sm" onClick={saveCustomer}>Salvar</Button>
              </div>
            </ModalCard>
          </ModalOverlay>
        )}
      </Card>
    </div>
  )
}