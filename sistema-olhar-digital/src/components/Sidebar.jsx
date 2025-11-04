import styled from 'styled-components'
import { NavLink } from 'react-router-dom'
import { FiHome, FiBox, FiShoppingCart, FiBarChart2, FiTruck, FiUsers } from 'react-icons/fi'

const Aside = styled.aside`
  background: #ffffff;
  color: #333333;
  border-right: 1px solid ${({ theme }) => theme.colors.border};
  padding: 16px; display: flex; flex-direction: column; gap: 8px;
  position: sticky; top: 0; height: 100vh; overflow-y: auto;
  @media (max-width: 768px) { display: none; }
`

const Item = styled(NavLink)`
  display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-radius: 8px;
  color: #333333;
  &.active, &:hover { background: #f0f0f0; }
`

export default function Sidebar() {
  return (
    <Aside>
      <Item to="/dashboard"><FiHome /> Dashboard</Item>
      <Item to="/orders"><FiShoppingCart /> Pedidos</Item>
      <Item to="/reports"><FiBarChart2 /> Relatórios</Item>
      <Item to="/suppliers"><FiTruck /> Fornecedores</Item>
      <Item to="/customers"><FiUsers /> Clientes</Item>
      <Item to="/products"><FiBox /> Produtos</Item>
    </Aside>
  )
}