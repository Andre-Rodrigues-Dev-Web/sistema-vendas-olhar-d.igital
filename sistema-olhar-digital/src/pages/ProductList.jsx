import styled from 'styled-components'
import { useEffect, useState } from 'react'
import { useProducts } from '../context/ProductContext'
import { FiEdit, FiTrash2, FiRefreshCw } from 'react-icons/fi'
import { Link, useNavigate } from 'react-router-dom'
import { Button, IconButton } from '../components/ui/Button'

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

const Actions = styled.div`
  display: flex; gap: 8px;
  a, button { color: ${({ theme }) => theme.colors.text}; background: transparent; border: none; cursor: pointer; }
  button.delete { color: ${({ theme }) => theme.colors.danger}; }
`

export default function ProductList() {
  const { items, loading, error, fetchProducts, deleteProduct } = useProducts()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  useEffect(() => { fetchProducts() }, [])

  const list = Array.isArray(items) ? items : []
  const filtered = list.filter(p => {
    const q = query.trim().toLowerCase()
    const matchesQuery = q === '' || String(p.name).toLowerCase().includes(q) || String(p.slug).toLowerCase().includes(q)
    const matchesActive = active === '' || String(p.active) === active
    const price = Number(p.price || 0)
    const minOk = minPrice === '' || price >= Number(minPrice)
    const maxOk = maxPrice === '' || price <= Number(maxPrice)
    return matchesQuery && matchesActive && minOk && maxOk
  })
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const start = (currentPage - 1) * pageSize
  const paged = filtered.slice(start, start + pageSize)

  return (
    <Card>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <h2>Produtos</h2>
        <div style={{ display: 'flex', gap: 8 }}>
          <IconButton onClick={() => fetchProducts()} title="Atualizar" $variant="ghost"><FiRefreshCw /></IconButton>
          <Button as={Link} to="/products/create" $variant="primary">+ Novo</Button>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '8px 0' }}>
        <input
          placeholder="Buscar por nome ou slug"
          value={query}
          onChange={e => { setQuery(e.target.value); setPage(1) }}
          style={{ padding: '8px 12px', border: '1px solid #e5e7eb', borderRadius: 8, flex: '1 1 240px' }}
        />
        <select value={active} onChange={e => { setActive(e.target.value); setPage(1) }} style={{ padding: '8px 12px', border: '1px solid #e5e7eb', borderRadius: 8 }}>
          <option value="">Todos</option>
          <option value="1">Ativos</option>
          <option value="0">Inativos</option>
        </select>
        <input type="number" placeholder="Preço mín." value={minPrice} onChange={e => { setMinPrice(e.target.value); setPage(1) }} style={{ padding: '8px 12px', border: '1px solid #e5e7eb', borderRadius: 8, width: 140 }} />
        <input type="number" placeholder="Preço máx." value={maxPrice} onChange={e => { setMaxPrice(e.target.value); setPage(1) }} style={{ padding: '8px 12px', border: '1px solid #e5e7eb', borderRadius: 8, width: 140 }} />
        <select value={pageSize} onChange={e => { setPageSize(Number(e.target.value)); setPage(1) }} style={{ padding: '8px 12px', border: '1px solid #e5e7eb', borderRadius: 8 }}>
          <option value={5}>5 por página</option>
          <option value={10}>10 por página</option>
          <option value={20}>20 por página</option>
        </select>
      </div>
      {loading && <p>Carregando...</p>}
      {error && <p style={{ color: '#ef4444' }}>{error}</p>}
      <TableWrap>
      <Table>
        <thead>
          <tr>
            <th>Imagem</th>
            <th>ID</th>
            <th>Nome</th>
            <th>SKU</th>
            <th>Preço</th>
            <th>Estoque</th>
            <th>Ativo</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {paged.map(p => (
            <tr key={p.id}>
              <td>
                <div style={{ width: 48, height: 48, borderRadius: 8, overflow: 'hidden', background: '#f1f5f9', border: '1px solid #e5e7eb' }}>
                  <img
                    src={p.main_image_url || p.image_url || 'https://via.placeholder.com/48?text=+'}
                    alt={p.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    loading="lazy"
                  />
                </div>
              </td>
              <td>{p.id}</td>
              <td><Link to={`/products/${p.id}`}>{p.name}</Link></td>
              <td>{p.sku || '-'}</td>
              <td>{p.price}</td>
              <td>{p.stock}</td>
              <td>{p.active ? 'Sim' : 'Não'}</td>
              <td>
                <Actions>
                  <Button as={Link} to={`/products/${p.id}/edit`} $size="sm" $variant="secondary"><FiEdit /> Editar</Button>
                  <Button $size="sm" $variant="danger" onClick={async () => { await deleteProduct(p.id); navigate('/products') }}><FiTrash2 /> Excluir</Button>
                </Actions>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, flexWrap: 'wrap', gap: 8 }}>
        <span style={{ color: '#64748b' }}>Página {currentPage} de {totalPages} · {filtered.length} itens</span>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button $variant="secondary" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>Anterior</Button>
          <Button $variant="secondary" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>Próxima</Button>
        </div>
      </div>
      </TableWrap>
    </Card>
  )
}