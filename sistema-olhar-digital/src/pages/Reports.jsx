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
    </div>
  )
}