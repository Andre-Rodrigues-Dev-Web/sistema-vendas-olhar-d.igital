import styled from 'styled-components'
import { useState } from 'react'
import { Button, IconButton } from '../components/ui/Button'
import { FiEdit } from 'react-icons/fi'

const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px; padding: 16px;
`

const TableWrap = styled.div`
  width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch;
`

const Table = styled.table`
  width: 100%; border-collapse: collapse; margin-top: 8px;
  th, td { border-bottom: 1px solid ${({ theme }) => theme.colors.border}; padding: 8px; text-align: left; word-break: break-word; }
  th { color: ${({ theme }) => theme.colors.muted }; font-weight: 600; }
  min-width: 820px;
  @media (max-width: 640px) { th, td { font-size: 12px; } }
`

const Filters = styled.div`
  display: flex; gap: 8px; flex-wrap: wrap; margin: 8px 0;
  input, select { padding: 8px 12px; border: 1px solid #e5e7eb; border-radius: 8px; }
`

const StatusBadge = styled.span`
  padding: 4px 8px; border-radius: 999px; font-size: 12px; border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ $status }) =>
    ($status === 'Pago' || $status === 'Entregue') ? '#dcfce7' :
    ($status === 'Pendente' || $status === 'Em transporte' || $status === 'Preparando') ? '#fef9c3' :
    '#fee2e2'};
`

const ModalOverlay = styled.div`
  position: fixed; inset: 0; background: rgba(0,0,0,0.35);
  display: flex; align-items: center; justify-content: center; z-index: 50;
`

const ModalCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 12px;
  width: 560px; max-width: calc(100% - 32px); box-shadow: 0 10px 25px rgba(0,0,0,0.08); padding: 16px;
`

const ModalHeader = styled.div`
  display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px;
  h3 { margin: 0; font-size: 1.1rem; color: ${({ theme }) => theme.colors.text }; }
`

export default function Orders() {
  const [orders, setOrders] = useState([
    { id: 1001, customer: 'Ana Silva', date: '2025-11-01', status: 'Pago', total: 299.90, delivery: 'Preparando' },
    { id: 1002, customer: 'Bruno Souza', date: '2025-11-02', status: 'Pendente', total: 159.50, delivery: 'Em transporte' },
    { id: 1003, customer: 'Carla Lima', date: '2025-11-03', status: 'Cancelado', total: 89.00, delivery: 'Cancelado' },
    { id: 1004, customer: 'Daniel Alves', date: '2025-11-03', status: 'Pago', total: 1299.00, delivery: 'Entregue' },
  ])
  const [modalOpen, setModalOpen] = useState(false)
  const [selected, setSelected] = useState(null)
  const [delivery, setDelivery] = useState('Preparando')
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('')
  const [deliveryFilter, setDeliveryFilter] = useState('')
  const [dateStart, setDateStart] = useState('')
  const [dateEnd, setDateEnd] = useState('')
  const [minTotal, setMinTotal] = useState('')
  const [maxTotal, setMaxTotal] = useState('')

  const currency = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

  const openModal = (order) => {
    setSelected(order)
    setDelivery(order.delivery || 'Preparando')
    setModalOpen(true)
  }

  const saveDelivery = () => {
    if (!selected) return
    setOrders(prev => prev.map(o => o.id === selected.id ? { ...o, delivery } : o))
    setModalOpen(false)
    setSelected(null)
  }

  const visible = orders.filter(o => {
    const matchesQ = q.trim() === '' || o.customer.toLowerCase().includes(q.trim().toLowerCase()) || String(o.id).includes(q.trim())
    const matchesStatus = status === '' || o.status === status
    const matchesDelivery = deliveryFilter === '' || (o.delivery || '') === deliveryFilter
    const d = new Date(o.date)
    const matchesStart = !dateStart || d >= new Date(dateStart)
    const matchesEnd = !dateEnd || d <= new Date(dateEnd)
    const minOk = minTotal === '' || o.total >= Number(minTotal)
    const maxOk = maxTotal === '' || o.total <= Number(maxTotal)
    return matchesQ && matchesStatus && matchesDelivery && matchesStart && matchesEnd && minOk && maxOk
  })

  return (
    <div>
      <h2>Gestão de Pedidos</h2>
      <Card>
        <Filters>
          <input
            placeholder="Buscar por cliente ou #pedido"
            value={q}
            onChange={e => setQ(e.target.value)}
            style={{ flex: '1 1 240px' }}
          />
          <select value={status} onChange={e => setStatus(e.target.value)}>
            <option value="">Status (pagamento)</option>
            <option>Pago</option>
            <option>Pendente</option>
            <option>Cancelado</option>
          </select>
          <select value={deliveryFilter} onChange={e => setDeliveryFilter(e.target.value)}>
            <option value="">Status de entrega</option>
            <option>Preparando</option>
            <option>Em transporte</option>
            <option>Entregue</option>
            <option>Cancelado</option>
            <option>Retornado</option>
          </select>
          <input type="date" value={dateStart} onChange={e => setDateStart(e.target.value)} />
          <input type="date" value={dateEnd} onChange={e => setDateEnd(e.target.value)} />
          <input type="number" placeholder="Total mín." value={minTotal} onChange={e => setMinTotal(e.target.value)} style={{ width: 140 }} />
          <input type="number" placeholder="Total máx." value={maxTotal} onChange={e => setMaxTotal(e.target.value)} style={{ width: 140 }} />
        </Filters>
        <TableWrap>
          <Table>
            <thead>
              <tr>
                <th>Pedido</th>
                <th>Cliente</th>
                <th>Data</th>
                <th>Status</th>
                <th>Entrega</th>
                <th>Total</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {visible.map(o => (
                <tr key={o.id}>
                  <td>#{o.id}</td>
                  <td>{o.customer}</td>
                  <td>{new Date(o.date).toLocaleDateString('pt-BR')}</td>
                  <td><StatusBadge $status={o.status}>{o.status}</StatusBadge></td>
                  <td><StatusBadge $status={o.delivery}>{o.delivery || '-'}</StatusBadge></td>
                  <td>{currency(o.total)}</td>
                  <td>
                    <IconButton title="Editar entrega" onClick={() => openModal(o)} $variant="ghost"><FiEdit /></IconButton>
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
                <h3>Editar status de entrega · Pedido #{selected?.id}</h3>
                <Button $variant="ghost" $size="sm" onClick={() => setModalOpen(false)}>Fechar</Button>
              </ModalHeader>
              <div style={{ display: 'grid', gap: 8 }}>
                <label style={{ color: '#64748b' }}>Status de entrega</label>
                <select value={delivery} onChange={e => setDelivery(e.target.value)} style={{ padding: '8px 12px', border: '1px solid #e5e7eb', borderRadius: 8 }}>
                  <option>Preparando</option>
                  <option>Em transporte</option>
                  <option>Entregue</option>
                  <option>Cancelado</option>
                  <option>Retornado</option>
                </select>
              </div>
              <div style={{ display:'flex', justifyContent:'flex-end', gap:8, marginTop: 12 }}>
                <Button $variant="secondary" $size="sm" onClick={() => setModalOpen(false)}>Cancelar</Button>
                <Button $size="sm" onClick={saveDelivery}>Salvar</Button>
              </div>
            </ModalCard>
          </ModalOverlay>
        )}
      </Card>
    </div>
  )
}