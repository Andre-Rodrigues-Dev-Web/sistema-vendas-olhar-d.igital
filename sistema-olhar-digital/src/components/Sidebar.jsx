import { useEffect, useState } from 'react'
import { FiHome, FiBox, FiShoppingCart, FiBarChart2, FiTruck, FiUsers, FiMapPin, FiUser, FiSettings } from 'react-icons/fi'
import { Aside, Item, LogoBox } from './Sidebar.styles'

export default function Sidebar() {
  const [logoUrl, setLogoUrl] = useState('')

  useEffect(() => {
    setLogoUrl(localStorage.getItem('app.logoUrl') || '')
    const handler = (e) => {
      const next = e.detail?.logoUrl ?? (localStorage.getItem('app.logoUrl') || '')
      setLogoUrl(next)
    }
    window.addEventListener('app:settings-updated', handler)
    return () => window.removeEventListener('app:settings-updated', handler)
  }, [])

  return (
    <Aside>
      <LogoBox>
        {logoUrl ? <img src={logoUrl} alt="Logo" /> : <span>Seu Logotipo</span>}
      </LogoBox>
      <Item to="/dashboard"><FiHome /> Dashboard</Item>
      <Item to="/orders"><FiShoppingCart /> Pedidos</Item>
      <Item to="/reports"><FiBarChart2 /> Relatórios</Item>
      <Item to="/suppliers"><FiTruck /> Fornecedores</Item>
      <Item to="/customers"><FiUsers /> Clientes</Item>
      <Item to="/cities"><FiMapPin /> Cidades & DDDs</Item>
      <Item to="/carriers"><FiTruck /> Transportadoras</Item>
      <Item to="/products"><FiBox /> Produtos</Item>
      <Item to="/profile"><FiUser /> Meu Perfil</Item>
      <Item to="/settings"><FiSettings /> Configurações</Item>
    </Aside>
  )
}