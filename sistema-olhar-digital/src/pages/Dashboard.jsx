import { useEffect, useMemo, useState } from 'react'
import { useProducts } from '../context/ProductContext'
import { api, endpoints } from '../api/client'
import { FiTrendingUp, FiPackage, FiAlertTriangle, FiCheckCircle } from 'react-icons/fi'
import { Wrap, PageHeader, Cards, Card, Title, Stat, IconCircle, Skeleton } from './Dashboard.styles'


function BarChart({ data = [], labels = [] }) {
  const width = 760
  const height = 260
  const padding = 28
  const max = Math.max(1, ...data)
  const innerW = width - padding * 2
  const innerH = height - padding * 2
  const barW = innerW / data.length
  const ticks = 4
  const yStep = max / ticks
  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: '260px' }}>
      <rect x={padding} y={padding} width={innerW} height={innerH} fill="#ffffff" stroke="#e5e7eb" rx="10" />
      {[...Array(ticks + 1)].map((_, t) => {
        const y = padding + (innerH / ticks) * t
        const val = Math.round(max - yStep * t)
        return (
          <g key={t}>
            <line x1={padding} y1={y} x2={padding + innerW} y2={y} stroke="#f1f5f9" />
            <text x={padding - 6} y={y + 4} textAnchor="end" fontSize="10" fill="#94a3b8">{val}</text>
          </g>
        )
      })}
      {data.map((v, i) => {
        const x = padding + i * barW + 8
        const h = ((innerH - 20) * v) / max
        const y = padding + innerH - h
        return (
          <g key={i}>
            <rect x={x} y={y} width={barW - 16} height={h} fill="#22c55e" rx="6" />
            <text x={x + (barW - 16)/2} y={y - 6} textAnchor="middle" fontSize="10" fill="#0f172a">{v}</text>
            <text x={x + (barW - 16)/2} y={padding + innerH + 14} textAnchor="middle" fontSize="10" fill="#64748b">{labels[i]}</text>
          </g>
        )
      })}
    </svg>
  )
}


export default function Dashboard() {
  const { items, loading, error, fetchProducts } = useProducts()
  useEffect(() => { fetchProducts() }, [])

  const [salesLoading, setSalesLoading] = useState(false)
  const [salesError, setSalesError] = useState(null)
  const [sales, setSales] = useState({ labels: [], data: [] })

  useEffect(() => {
    let mounted = true
    const run = async () => {
      setSalesLoading(true); setSalesError(null)
      try {
        const { data } = await api.get(endpoints.salesDaily(7))
        if (mounted) setSales({ labels: data.labels || [], data: data.data || [] })
      } catch (e) {
        if (mounted) setSalesError('Erro ao carregar vendas')
      } finally {
        if (mounted) setSalesLoading(false)
      }
    }
    run()
    return () => { mounted = false }
  }, [])

  const stats = useMemo(() => {
    const list = Array.isArray(items) ? items : []
    const total = list.length
    const active = list.filter(p => Number(p.active) === 1).length
    const outOfStock = list.filter(p => Number(p.stock || 0) <= 0).length
    // Prévia de vendas (mock para preview). Em integração real, viriam da API de vendas.
    const soldToday = Math.round(total * 0.2)
    return { total, active, outOfStock, soldToday }
  }, [items])

  const chartData = useMemo(() => {
    // Usa dados vindos da API de vendas
    if (sales && Array.isArray(sales.labels) && Array.isArray(sales.data) && sales.labels.length === sales.data.length) {
      return { labels: sales.labels, data: sales.data }
    }
    return { labels: [], data: [] }
  }, [sales])

  return (
    <Wrap>
      <PageHeader>
        <Title>Dashboard</Title>
        <p style={{ margin: 0, color: '#64748b' }}>Visão geral do sistema de vendas</p>
      </PageHeader>
      {loading && (
        <Cards>
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 10, alignItems: 'center' }}>
                <Skeleton $h={40} style={{ width: 40 }} />
                <div style={{ display: 'grid', gap: 8 }}>
                  <Skeleton $h={12} />
                  <Skeleton $h={24} />
                </div>
              </div>
            </Card>
          ))}
        </Cards>
      )}
      {error && <p style={{ color: '#ef4444' }}>{error}</p>}
      {!loading && (
      <Cards>
        <Card>
          <Stat>
            <IconCircle $variant="success"><FiTrendingUp /></IconCircle>
            <div>
              <h3>Produtos Vendidos (preview)</h3>
              <strong>{new Intl.NumberFormat('pt-BR').format(stats.soldToday)}</strong>
              <div><small>Hoje</small></div>
            </div>
          </Stat>
        </Card>
        <Card>
          <Stat>
            <IconCircle $variant="warning"><FiAlertTriangle /></IconCircle>
            <div>
              <h3>Produtos em Falta</h3>
              <strong style={{ color: '#ef4444' }}>{new Intl.NumberFormat('pt-BR').format(stats.outOfStock)}</strong>
              <div><small>Estoque ≤ 0</small></div>
            </div>
          </Stat>
        </Card>
        <Card>
          <Stat>
            <IconCircle $variant="info"><FiCheckCircle /></IconCircle>
            <div>
              <h3>Produtos Ativos</h3>
              <strong>{new Intl.NumberFormat('pt-BR').format(stats.active)}</strong>
              <div><small>Disponíveis para venda</small></div>
            </div>
          </Stat>
        </Card>
        <Card>
          <Stat>
            <IconCircle><FiPackage /></IconCircle>
            <div>
              <h3>Total de Produtos</h3>
              <strong>{new Intl.NumberFormat('pt-BR').format(stats.total)}</strong>
              <div><small>Cadastrados</small></div>
            </div>
          </Stat>
        </Card>
      </Cards>
      )}
      <Card>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <h3 style={{ marginTop: 0, color: '#666666' }}>Relatório de Vendas (preview, últimos 7 dias)</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#64748b' }}>
            <span style={{ width: 10, height: 10, borderRadius: 999, background: '#22c55e', display: 'inline-block' }} />
            <small>Vendas</small>
          </div>
        </div>
        {salesLoading ? (
          <Skeleton $h={260} />
        ) : (
          salesError ? (
            <div style={{ padding: 16, color: '#ef4444' }}>{salesError}</div>
          ) : chartData.data.length > 0 ? (
            <BarChart data={chartData.data} labels={chartData.labels} />
          ) : (
            <div style={{ padding: 16, color: '#94a3b8' }}>Sem dados de vendas para exibir.</div>
          )
        )}
      </Card>
    </Wrap>
  )
}