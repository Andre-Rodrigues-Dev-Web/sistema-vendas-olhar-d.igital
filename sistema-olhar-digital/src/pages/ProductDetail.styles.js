import styled from 'styled-components'

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px; padding: 16px; max-width: 900px;
`

export const Grid = styled.div`
  display: grid; grid-template-columns: 2fr 1fr; gap: 12px;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`

export const Header = styled.div`
  display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;
`

export const Badges = styled.div`
  display: flex; gap: 8px; align-items: center; flex-wrap: wrap;
`

export const Badge = styled.span`
  display: inline-flex; align-items: center; gap: 6px;
  padding: 6px 10px; border-radius: 999px; font-size: 12px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ $variant, theme }) => $variant === 'success' ? '#dcfce7' : $variant === 'warning' ? '#fef9c3' : '#f1f5f9'};
  color: ${({ theme }) => theme.colors.text};
`

export const Section = styled.div`
  margin-top: 12px;
  h3 { margin: 0 0 8px 0; color: ${({ theme }) => theme.colors.muted }; }
`

export const InfoRow = styled.div`
  display: grid; grid-template-columns: 1fr 1fr; gap: 12px;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`

export const DescriptionBox = styled.div`
  background: #fff; border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 8px; padding: 12px;
`

export const Gallery = styled.div`
  display: grid; grid-template-columns: 1fr; gap: 12px;
`

export const MainImage = styled.div`
  width: 100%; aspect-ratio: 4/3; border-radius: 8px; overflow: hidden; border: 1px solid ${({ theme }) => theme.colors.border}; background: #f1f5f9;
  img { width: 100%; height: 100%; object-fit: cover; display: block; }
`

export const Thumbs = styled.div`
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;
  @media (max-width: 768px) { grid-template-columns: repeat(3, 1fr); }
  div { border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 8px; overflow: hidden; background: #fff; }
  img { width: 100%; height: 80px; object-fit: cover; display: block; }
`