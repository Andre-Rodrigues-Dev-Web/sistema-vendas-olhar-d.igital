import styled from 'styled-components'
import { FiSearch, FiUser } from 'react-icons/fi'

const Bar = styled.header`
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;
  padding: 8px 16px; background: #333333; color: #ffffff;
  position: sticky; top: 0; z-index: 10;
  @media (max-width: 768px) { padding: 10px 12px; }
`

const Input = styled.input`
  background: #f7f7f7; border: 1px solid #e5e7eb;
  color: #333333; padding: 8px 12px; border-radius: 8px; width: 280px;
  @media (max-width: 768px) { width: 100%; }
`

export default function Topbar() {
  return (
    <Bar>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: '#ffffff' }}>
        <FiSearch />
        <Input placeholder="Buscar..." />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: '#ffffff' }}>
        <FiUser />
        <span style={{ color: '#ffffff' }}>Olá, Admin</span>
      </div>
    </Bar>
  )
}