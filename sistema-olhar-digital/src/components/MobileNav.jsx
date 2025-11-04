import styled from 'styled-components'
import { NavLink } from 'react-router-dom'
import { FiHome, FiShoppingCart, FiBox, FiBarChart2, FiUsers, FiUser } from 'react-icons/fi'

const Bar = styled.nav`
  position: fixed; bottom: 0; left: 0; right: 0; z-index: 20;
  background: #ffffff; border-top: 1px solid ${({ theme }) => theme.colors.border};
  display: flex; justify-content: space-around; align-items: center; gap: 8px; padding: 8px 12px; height: 64px;
  box-shadow: 0 -6px 20px rgba(0,0,0,0.06);
  @media (min-width: 769px) { display: none; }
  padding-bottom: calc(8px + env(safe-area-inset-bottom));
`

const Item = styled(NavLink)`
  display: inline-flex; flex-direction: column; align-items: center; gap: 4px; color: #334155; font-size: 12px;
  text-decoration: none; padding: 6px 10px; border-radius: 10px;
  &.active { color: #0f172a; background: #f1f5f9; }
`

export default function MobileNav() {
  return (
    <Bar>
      <Item to="/dashboard"><FiHome /> Dashboard</Item>
      <Item to="/orders"><FiShoppingCart /> Pedidos</Item>
      <Item to="/products"><FiBox /> Produtos</Item>
      <Item to="/reports"><FiBarChart2 /> Relatórios</Item>
      <Item to="/customers"><FiUsers /> Clientes</Item>
      <Item to="/profile"><FiUser /> Perfil</Item>
    </Bar>
  )
}