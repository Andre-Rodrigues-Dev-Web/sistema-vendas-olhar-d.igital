import { FiHome, FiShoppingCart, FiBox, FiBarChart2, FiUsers, FiUser } from 'react-icons/fi'
import { Bar, Item } from './MobileNav.styles'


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