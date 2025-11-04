import styled from 'styled-components'

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px; padding: 16px;
`

export const TableWrap = styled.div`
  width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch;
`

export const Table = styled.table`
  width: 100%; border-collapse: collapse; margin-top: 8px;
  th, td { border-bottom: 1px solid ${({ theme }) => theme.colors.border}; padding: 8px; text-align: left; word-break: break-word; }
  th { color: ${({ theme }) => theme.colors.muted }; font-weight: 600; }
  min-width: 820px;
  @media (max-width: 640px) { th, td { font-size: 12px; } }
`

export const Actions = styled.div`
  display: flex; gap: 8px;
  a, button { color: ${({ theme }) => theme.colors.text}; background: transparent; border: none; cursor: pointer; }
  button.delete { color: ${({ theme }) => theme.colors.danger}; }
`