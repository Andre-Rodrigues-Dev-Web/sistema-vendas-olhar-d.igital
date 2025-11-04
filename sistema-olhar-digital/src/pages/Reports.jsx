import styled from 'styled-components'

const Grid = styled.div`
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 12px;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`

const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px; padding: 16px; display: flex; flex-direction: column; gap: 6px;
`

const Title = styled.span`
  color: ${({ theme }) => theme.colors.muted}; font-size: 14px;
`

const Value = styled.span`
  font-size: 20px; font-weight: 700;
`

const TableWrap = styled.div`
  width: 100%; overflow-x: auto;
`

const Table = styled.table`
  width: 100%; border-collapse: collapse; margin-top: 8px;
  th, td { border-bottom: 1px solid ${({ theme }) => theme.colors.border}; padding: 8px; text-align: left; }
  th { color: ${({ theme }) => theme.colors.muted }; font-weight: 600; }
  min-width: 720px;
`

export default function Reports() {
  const kpis = [
    { title: 'Receita (30 dias)', value: 47890.35 },
    { title: 'Pedidos (30 dias)', value: 324 },
    { title: 'Ticket Médio', value: 147.78 },
  ]

  const monthly = [
    { month: 'Jul', revenue: 32540.12, orders: 280 },
    { month: 'Ago', revenue: 40123.77, orders: 315 },
    { month: 'Set', revenue: 38990.51, orders: 298 },
    { month: 'Out', revenue: 45678.04, orders: 340 },
    { month: 'Nov', revenue: 47890.35, orders: 324 },
  ]

  const currency = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

  // Dados mockados: cidades de MG por DDD (onde os produtos são mais vendidos)
  const mgCitySales = [
    { city: 'Belo Horizonte', ddd: '31', orders: 640, revenue: 182340.50 },
    { city: 'Contagem', ddd: '31', orders: 320, revenue: 86540.10 },
    { city: 'Juiz de Fora', ddd: '32', orders: 290, revenue: 74210.85 },
    { city: 'Governador Valadares', ddd: '33', orders: 210, revenue: 53120.40 },
    { city: 'Uberlândia', ddd: '34', orders: 480, revenue: 129870.00 },
    { city: 'Uberaba', ddd: '34', orders: 220, revenue: 58900.30 },
    { city: 'Poços de Caldas', ddd: '35', orders: 160, revenue: 43120.75 },
    { city: 'Divinópolis', ddd: '37', orders: 185, revenue: 46210.00 },
    { city: 'Montes Claros', ddd: '38', orders: 355, revenue: 91840.65 },
  ]

  // Agrupamento por DDD (regiões)
  const mgRegionByDDD = [
    { ddd: '31', region: 'Região Metropolitana BH', orders: 960, revenue: 268880.60 },
    { ddd: '32', region: 'Zona da Mata', orders: 290, revenue: 74210.85 },
    { ddd: '33', region: 'Vale do Rio Doce', orders: 210, revenue: 53120.40 },
    { ddd: '34', region: 'Triângulo Mineiro', orders: 700, revenue: 188770.30 },
    { ddd: '35', region: 'Sul de Minas', orders: 160, revenue: 43120.75 },
    { ddd: '37', region: 'Centro-Oeste de Minas', orders: 185, revenue: 46210.00 },
    { ddd: '38', region: 'Norte de Minas', orders: 355, revenue: 91840.65 },
  ]

  return (
    <div>
      <h2>Relatórios Gerais</h2>
      <Grid>
        {kpis.map((k, i) => (
          <Card key={i}>
            <Title>{k.title}</Title>
            <Value>{typeof k.value === 'number' ? currency(k.value) : k.value}</Value>
          </Card>
        ))}
      </Grid>
      <Card>
        <Title>Resumo Mensal</Title>
        <TableWrap>
          <Table>
            <thead>
              <tr><th>Mês</th><th>Receita</th><th>Pedidos</th></tr>
            </thead>
            <tbody>
              {monthly.map((m, idx) => (
                <tr key={idx}><td>{m.month}</td><td>{currency(m.revenue)}</td><td>{m.orders}</td></tr>
              ))}
            </tbody>
          </Table>
        </TableWrap>
      </Card>
      <Card>
        <Title>MG · Cidades mais vendidas por DDD</Title>
        <TableWrap>
          <Table>
            <thead>
              <tr><th>Cidade</th><th>DDD</th><th>Pedidos</th><th>Receita</th></tr>
            </thead>
            <tbody>
              {mgCitySales.map((c, i) => (
                <tr key={i}><td>{c.city}</td><td>{c.ddd}</td><td>{c.orders}</td><td>{currency(c.revenue)}</td></tr>
              ))}
            </tbody>
          </Table>
        </TableWrap>
      </Card>
      <Card>
        <Title>MG · Regiões por DDD (totais)</Title>
        <TableWrap>
          <Table>
            <thead>
              <tr><th>Região</th><th>DDD</th><th>Pedidos</th><th>Receita</th></tr>
            </thead>
            <tbody>
              {mgRegionByDDD.map((r, i) => (
                <tr key={i}><td>{r.region}</td><td>{r.ddd}</td><td>{r.orders}</td><td>{currency(r.revenue)}</td></tr>
              ))}
            </tbody>
          </Table>
        </TableWrap>
      </Card>
    </div>
  )
}