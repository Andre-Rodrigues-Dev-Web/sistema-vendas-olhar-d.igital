import styled from 'styled-components'
import { NavLink } from 'react-router-dom'

export const Aside = styled.aside`
  background: #ffffff;
  color: #333333;
  border-right: 1px solid ${({ theme }) => theme.colors.border};
  padding: 16px; display: flex; flex-direction: column; gap: 8px;
  position: sticky; top: 0; height: 100vh; overflow-y: auto;
  box-shadow: 2px 0 12px rgba(0,0,0,0.04);
  @media (max-width: 768px) { display: none; }
`

export const Item = styled(NavLink)`
  display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-radius: 8px;
  color: #333333;
  &.active, &:hover { background: #f0f0f0; }
`

export const LogoBox = styled.div`
  display: flex; align-items: center; justify-content: center; height: 80px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border}; margin-bottom: 8px;
  img { max-width: 100%; max-height: 60px; object-fit: contain; }
  span { color: ${({ theme }) => theme.colors.muted }; font-weight: 700; }
`