import styled from 'styled-components'

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px; padding: 16px;
`

export const TableWrap = styled.div`
  width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch;
  @media (max-width: 640px) { display: none; }
`

export const Table = styled.table`
  width: 100%; border-collapse: collapse; margin-top: 8px;
  th, td { border-bottom: 1px solid ${({ theme }) => theme.colors.border}; padding: 8px; text-align: left; word-break: break-word; }
  th { color: ${({ theme }) => theme.colors.muted }; font-weight: 600; }
  min-width: 720px;
  @media (max-width: 640px) { th, td { font-size: 12px; } }
`

export const PageGrid = styled.div`
  display: grid; gap: 16px;
  grid-template-columns: 1fr 320px;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`

export const MobileList = styled.div`
  display: none;
  @media (max-width: 640px) { display: grid; gap: 8px; }
`

export const MsgAside = styled.aside`
  border-left: 1px solid ${({ theme }) => theme.colors.border};
  padding-left: 12px;
  @media (max-width: 768px) { display: none; }
`

export const MsgHeader = styled.div`
  display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;
  h3 { margin: 0; font-size: 0.98rem; color: ${({ theme }) => theme.colors.text }; }
`

export const MsgList = styled.div`
  display: flex; flex-direction: column; gap: 8px;
  max-height: calc(100vh - 220px); overflow: auto;
`

export const MsgItem = styled.div`
  background: ${({ $from }) => ($from === 'Cliente' ? '#F9FAFB' : '#EEF2FF')};
  border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 10px;
  padding: 10px; font-size: 13px; color: ${({ theme }) => theme.colors.text };
  .meta { font-size: 11px; color: ${({ theme }) => theme.colors.muted }; margin-bottom: 6px; }
`

export const OrderCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 12px;
  padding: 12px; display: grid; gap: 8px; word-break: break-word;
  @media (max-width: 400px) { padding: 10px; gap: 6px; }
`

export const Filters = styled.div`
  display: flex; gap: 8px; flex-wrap: wrap; margin: 8px 0;
  input, select { padding: 8px 12px; border: 1px solid #e5e7eb; border-radius: 8px; flex: 1 1 160px; }
  @media (max-width: 640px) {
    gap: 6px;
    input, select { width: 100%; flex: 1 1 100%; }
  }
`

export const StatusBadge = styled.span`
  padding: 4px 8px; border-radius: 999px; font-size: 12px; border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ $status }) =>
    ($status === 'Pago' || $status === 'Entregue') ? '#dcfce7' :
    ($status === 'Pendente' || $status === 'Em transporte' || $status === 'Preparando') ? '#fef9c3' :
    '#fee2e2'};
`

export const ModalOverlay = styled.div`
  position: fixed; inset: 0; background: rgba(0,0,0,0.35);
  display: flex; align-items: center; justify-content: center; z-index: 50;
`

export const ModalCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 12px;
  width: 560px; max-width: calc(100% - 32px); box-shadow: 0 10px 25px rgba(0,0,0,0.08); padding: 16px;
`

export const ModalHeader = styled.div`
  display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px;
  h3 { margin: 0; font-size: 1.1rem; color: ${({ theme }) => theme.colors.text }; }
`