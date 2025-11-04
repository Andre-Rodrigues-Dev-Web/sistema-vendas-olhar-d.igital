import styled from 'styled-components'

export const Page = styled.div`
  display: flex; flex-direction: column; gap: 16px;
`

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px; padding: 16px; max-width: 980px; box-shadow: 0 10px 20px rgba(0,0,0,0.04);
`

export const Row = styled.div`
  display: grid; grid-template-columns: 1fr 1fr; gap: 12px;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`

export const Field = styled.div`
  display: flex; flex-direction: column; gap: 6px;
  label { color: ${({ theme }) => theme.colors.muted }; }
  input { background: #f7f7f7; border: 1px solid ${({ theme }) => theme.colors.border}; color: ${({ theme }) => theme.colors.text}; padding: 10px; border-radius: 8px; }
`

export const PreviewBox = styled.div`
  display: flex; align-items: center; justify-content: center; border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 12px;
  background: #ffffff; min-height: 120px; overflow: hidden;
`

export const Hint = styled.small`
  color: ${({ theme }) => theme.colors.muted };
`

export const Column = styled.div`
  display: flex; flex-direction: column; gap: 10px;
`

export const SectionTitle = styled.h3`
  margin: 0 0 12px 0; color: ${({ theme }) => theme.colors.muted };
`

export const Title = styled.h1`
  margin: 0;
`

export const ActionsBar = styled.div`
  display: flex; gap: 8px; justify-content: flex-end; margin-top: 12px;
`