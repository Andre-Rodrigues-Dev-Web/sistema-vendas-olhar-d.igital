import styled from 'styled-components'

export const Page = styled.div`
  display: flex; flex-direction: column; gap: 16px;
`

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px; padding: 16px; max-width: 980px; box-shadow: 0 10px 20px rgba(0,0,0,0.04);
`

export const ProfileHeader = styled.div`
  background: linear-gradient(135deg, rgba(34,197,94,0.12), rgba(34,197,94,0.06));
  border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 12px; padding: 16px; max-width: 980px;
`

export const HeaderContent = styled.div`
  display: flex; align-items: center; gap: 12px;
  @media (max-width: 640px) { flex-direction: column; text-align: center; }
`

export const Row = styled.div`
  display: grid; grid-template-columns: 140px 1fr; gap: 12px; margin-bottom: 12px;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`

export const Field = styled.div`
  display: flex; flex-direction: column; gap: 6px;
  label { color: ${({ theme }) => theme.colors.muted }; }
  input, select, textarea { background: #f7f7f7; border: 1px solid ${({ theme }) => theme.colors.border}; color: ${({ theme }) => theme.colors.text}; padding: 10px; border-radius: 8px; }
`

export const Avatar = styled.div`
  width: 120px; height: 120px; border-radius: 50%;
  border: 2px solid ${({ theme }) => theme.colors.surface}; box-shadow: 0 8px 24px rgba(0,0,0,0.08);
  background: #e2f7ea;
  display: flex; align-items: center; justify-content: center; overflow: hidden; font-weight: 700; color: #14532d; font-size: 1.6rem;
  img { width: 100%; height: 100%; object-fit: cover; }
  @media (max-width: 480px) { width: 96px; height: 96px; font-size: 1.3rem; }
`

export const Summary = styled.div`
  display: grid; gap: 6px; align-items: center;
  .name { font-size: 1.25rem; font-weight: 700; color: ${({ theme }) => theme.colors.text}; }
  .role { color: ${({ theme }) => theme.colors.muted }; }
  .email { color: #0f766e; }
`

export const Actions = styled.div`
  display: flex; align-items: center; justify-content: flex-end; gap: 8px; margin-top: 8px;
  position: sticky; bottom: 0; background: ${({ theme }) => theme.colors.surface}; padding-top: 12px;
`

export const Prefs = styled.div`
  display: grid; grid-template-columns: repeat(2, minmax(220px, 1fr)); gap: 10px;
  @media (max-width: 640px) { grid-template-columns: 1fr; }
`

export const Toggle = styled.label`
  display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 12px;
  border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 10px; background: #f8fafc;
  color: ${({ theme }) => theme.colors.text}; cursor: pointer;
  input { appearance: none; width: 42px; height: 24px; border-radius: 999px; position: relative; outline: none; cursor: pointer; border: 1px solid ${({ theme }) => theme.colors.border}; background: #e5e7eb; }
  input:checked { background: ${({ theme }) => theme.colors.primary }; border-color: ${({ theme }) => theme.colors.primary }; }
  input::after { content: ''; position: absolute; top: 50%; left: 2px; transform: translateY(-50%); width: 20px; height: 20px; border-radius: 50%; background: #ffffff; box-shadow: 0 1px 3px rgba(0,0,0,0.2); transition: left .2s ease; }
  input:checked::after { left: 20px; }
`

export const SectionTitle = styled.h3`
  margin: 8px 0 4px; font-size: 1.05rem; color: ${({ theme }) => theme.colors.text };
`

export const SaveInfo = styled.span`
  font-size: 0.85rem; color: ${({ theme }) => theme.colors.muted };
`