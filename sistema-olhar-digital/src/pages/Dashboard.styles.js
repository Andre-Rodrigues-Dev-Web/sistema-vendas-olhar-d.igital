import styled from 'styled-components'

export const Wrap = styled.div`
  display: grid; gap: 16px; max-width: 1200px;
`

export const PageHeader = styled.div`
  display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: 8px;
`

export const Cards = styled.div`
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px;
  @media (max-width: 1024px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 640px) { grid-template-columns: 1fr; }
`

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px; padding: 16px; box-shadow: 0 6px 20px rgba(0,0,0,0.06);
`

export const Title = styled.h2`
  margin: 0; color: ${({ theme }) => theme.colors.text}; font-weight: 700;
`

export const Stat = styled.div`
  display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center;
  h3 { margin: 0; font-size: 12px; color: ${({ theme }) => theme.colors.muted }; text-transform: uppercase; letter-spacing: 0.08em; }
  strong { font-size: 28px; line-height: 1; }
  small { color: #64748b; }
`

export const IconCircle = styled.div`
  width: 40px; height: 40px; border-radius: 999px; display: grid; place-items: center;
  color: #0f172a; background: ${({ $variant }) => $variant === 'success' ? '#dcfce7' : $variant === 'warning' ? '#fef9c3' : $variant === 'info' ? '#e0f2fe' : '#f1f5f9'};
  border: 1px solid #e5e7eb;
`

export const Skeleton = styled.div`
  position: relative; overflow: hidden; border-radius: 8px; background: #f1f5f9; height: ${({ $h }) => $h || 80}px;
  &::after {
    content: ''; position: absolute; inset: 0; transform: translateX(-100%);
    background: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.6) 50%, rgba(255,255,255,0) 100%);
    animation: shimmer 1.6s infinite;
  }
  @keyframes shimmer {
    100% { transform: translateX(100%); }
  }
`