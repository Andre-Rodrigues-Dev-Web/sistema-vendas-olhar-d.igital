import styled from 'styled-components'
import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FiHome, FiBox, FiShoppingCart, FiBarChart2, FiTruck, FiUsers, FiMapPin, FiUser, FiSettings } from 'react-icons/fi'

const Aside = styled.aside`
  background: #ffffff;
  color: #333333;
  border-right: 1px solid ${({ theme }) => theme.colors.border};
  padding: 16px; display: flex; flex-direction: column; gap: 8px;
  position: sticky; top: 0; height: 100vh; overflow-y: auto;
  box-shadow: 2px 0 12px rgba(0,0,0,0.04);
  @media (max-width: 768px) { display: none; }
`

const LogoBox = styled.div`
  display: flex; align-items: center; justify-content: center; height: 80px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border}; margin-bottom: 8px;
  img { max-width: 100%; max-height: 60px; object-fit: contain; }
  span { color: ${({ theme }) => theme.colors.muted }; font-weight: 700; }
`

const Item = styled(NavLink)`
  display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-radius: 8px;
  color: #333333;
  &.active, &:hover { background: #f0f0f0; }
`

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