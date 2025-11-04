import styled from 'styled-components'

export const Grid = styled.div`
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 12px;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px; padding: 16px; display: flex; flex-direction: column; gap: 6px;
`

export const Title = styled.span`
  color: ${({ theme }) => theme.colors.muted}; font-size: 14px;
`

export const Value = styled.span`
  font-size: 20px; font-weight: 700;
`

export const TableWrap = styled.div`
  width: 100%; overflow-x: auto;
`

export const Table = styled.table`
  width: 100%; border-collapse: collapse; margin-top: 8px;
  th, td { border-bottom: 1px solid ${({ theme }) => theme.colors.border}; padding: 8px; text-align: left; }
  th { color: ${({ theme }) => theme.colors.muted }; font-weight: 600; }
  min-width: 720px;
`