import { FiSearch, FiUser } from 'react-icons/fi'
import { Bar, Input } from './Topbar.styles'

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