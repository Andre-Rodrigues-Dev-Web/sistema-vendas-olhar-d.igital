import styled from 'styled-components'

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px; padding: 16px; max-width: 900px;
`

export const Row = styled.div`
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 12px;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`

export const Field = styled.div`
  display: flex; flex-direction: column; gap: 6px;
  label { color: ${({ theme }) => theme.colors.muted }; }
  input { background: #f7f7f7; border: 1px solid ${({ theme }) => theme.colors.border}; color: ${({ theme }) => theme.colors.text}; padding: 10px; border-radius: 8px; }
`

export const TableWrap = styled.div`
  width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; margin-top: 12px;
  @media (max-width: 768px) { display: none; }
`

export const Table = styled.table`
  width: 100%; border-collapse: collapse; margin-top: 8px;
  th, td { border-bottom: 1px solid ${({ theme }) => theme.colors.border}; padding: 8px; text-align: left; word-break: break-word; }
  th { color: ${({ theme }) => theme.colors.muted }; font-weight: 600; }
  min-width: 640px;
  @media (max-width: 640px) { th, td { font-size: 12px; } }
`

export const Filters = styled.div`
  display: flex; gap: 8px; flex-wrap: wrap; margin: 8px 0;
  input, select { padding: 8px 12px; border: 1px solid #e5e7eb; border-radius: 8px; }
  @media (max-width: 640px) {
    width: 100%;
    input, select { flex: 1 1 100%; width: 100%; }
  }
`

export const Actions = styled.div`
  display: flex; align-items: center; justify-content: flex-end; gap: 8px; margin-bottom: 12px;
`

export const ModalOverlay = styled.div`
  position: fixed; inset: 0; background: rgba(0,0,0,0.35);
  display: flex; align-items: center; justify-content: center; z-index: 50;
`

export const ModalCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 12px;
  width: 720px; max-width: calc(100% - 32px); box-shadow: 0 10px 25px rgba(0,0,0,0.08); padding: 16px;
`

export const ModalHeader = styled.div`
  display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px;
  h3 { margin: 0; font-size: 1.1rem; color: ${({ theme }) => theme.colors.text }; }
`

export const Helper = styled.div`
  font-size: 0.85rem; color: ${({ error }) => error ? '#b91c1c' : '#6b7280'};
`

export const MobileList = styled.div`
  display: none; gap: 10px; margin-top: 12px;
  @media (max-width: 768px) { display: grid; }
`

export const SupplierCard = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 12px; padding: 12px;
  background: #fbfbfb; display: grid; gap: 6px; word-break: break-word;
  .name { font-weight: 600; color: ${({ theme }) => theme.colors.text}; }
  .meta { color: ${({ theme }) => theme.colors.muted}; font-size: 0.9rem; }
`