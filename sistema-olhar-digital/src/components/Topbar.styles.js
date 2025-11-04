import styled from 'styled-components'

export const Bar = styled.header`
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;
  padding: 8px 16px; background: #333333; color: #ffffff;
  position: sticky; top: 0; z-index: 10;
  @media (max-width: 768px) { padding: 10px 12px; }
`

export const Input = styled.input`
  background: #f7f7f7; border: 1px solid #e5e7eb;
  color: #333333; padding: 8px 12px; border-radius: 8px; width: 280px;
  @media (max-width: 768px) { width: 100%; }
`