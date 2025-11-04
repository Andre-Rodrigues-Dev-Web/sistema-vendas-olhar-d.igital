import styled from 'styled-components'

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px; padding: 16px; max-width: 900px;
`

export const Row = styled.div`
  display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 12px; margin-bottom: 12px;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`

export const Field = styled.div`
  display: flex; flex-direction: column; gap: 6px;
  label { color: ${({ theme }) => theme.colors.muted }; }
  input, select { background: #f7f7f7; border: 1px solid ${({ theme }) => theme.colors.border}; color: ${({ theme }) => theme.colors.text}; padding: 10px; border-radius: 8px; }
`

export const Actions = styled.div`
  display: flex; justify-content: flex-end; gap: 8px; margin-top: 8px;
`

export const Filters = styled.div`
  display: flex; gap: 8px; flex-wrap: wrap; margin: 8px 0;
  input, select { padding: 8px 12px; border: 1px solid #e5e7eb; border-radius: 8px; }
`

export const TableWrap = styled.div`
  width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; margin-top: 12px;
`

export const Table = styled.table`
  width: 100%; border-collapse: collapse; margin-top: 8px;
  th, td { border-bottom: 1px solid ${({ theme }) => theme.colors.border }; padding: 8px; text-align: left; word-break: break-word; }
  th { color: ${({ theme }) => theme.colors.muted }; font-weight: 600; }
  min-width: 640px;
  @media (max-width: 640px) { th, td { font-size: 12px; } }
`

export const Button = styled.button`
  padding: 8px 12px; border-radius: 8px; border: 1px solid ${({ theme }) => theme.colors.border}; cursor: pointer;
  background: ${({ $variant }) => $variant === 'primary' ? '#22c55e' : '#f3f4f6'};
  color: ${({ $variant }) => $variant === 'primary' ? '#0b3b1f' : '#111827'};
`