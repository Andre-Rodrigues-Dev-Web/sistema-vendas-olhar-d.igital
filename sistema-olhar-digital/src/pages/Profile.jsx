import styled from 'styled-components'
import { useEffect, useState } from 'react'
import { Button } from '../components/ui/Button'

const Page = styled.div`
  display: flex; flex-direction: column; gap: 16px;
`

const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px; padding: 16px; max-width: 980px; box-shadow: 0 10px 20px rgba(0,0,0,0.04);
`

const ProfileHeader = styled.div`
  background: linear-gradient(135deg, rgba(34,197,94,0.12), rgba(34,197,94,0.06));
  border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 12px; padding: 16px; max-width: 980px;
`

const HeaderContent = styled.div`
  display: flex; align-items: center; gap: 12px;
  @media (max-width: 640px) { flex-direction: column; text-align: center; }
`

const Row = styled.div`
  display: grid; grid-template-columns: 140px 1fr; gap: 12px; margin-bottom: 12px;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`

const Field = styled.div`
  display: flex; flex-direction: column; gap: 6px;
  label { color: ${({ theme }) => theme.colors.muted }; }
  input, select, textarea { background: #f7f7f7; border: 1px solid ${({ theme }) => theme.colors.border}; color: ${({ theme }) => theme.colors.text}; padding: 10px; border-radius: 8px; }
`

const Avatar = styled.div`
  width: 120px; height: 120px; border-radius: 50%;
  border: 2px solid ${({ theme }) => theme.colors.surface}; box-shadow: 0 8px 24px rgba(0,0,0,0.08);
  background: #e2f7ea;
  display: flex; align-items: center; justify-content: center; overflow: hidden; font-weight: 700; color: #14532d; font-size: 1.6rem;
  img { width: 100%; height: 100%; object-fit: cover; }
  @media (max-width: 480px) { width: 96px; height: 96px; font-size: 1.3rem; }
`

const Summary = styled.div`
  display: grid; gap: 6px; align-items: center;
  .name { font-size: 1.25rem; font-weight: 700; color: ${({ theme }) => theme.colors.text}; }
  .role { color: ${({ theme }) => theme.colors.muted }; }
  .email { color: #0f766e; }
`

const Actions = styled.div`
  display: flex; align-items: center; justify-content: flex-end; gap: 8px; margin-top: 8px;
  position: sticky; bottom: 0; background: ${({ theme }) => theme.colors.surface}; padding-top: 12px;
`

const Prefs = styled.div`
  display: grid; grid-template-columns: repeat(2, minmax(220px, 1fr)); gap: 10px;
  @media (max-width: 640px) { grid-template-columns: 1fr; }
`

const Toggle = styled.label`
  display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 12px;
  border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 10px; background: #f8fafc;
  color: ${({ theme }) => theme.colors.text}; cursor: pointer;
  input { appearance: none; width: 42px; height: 24px; border-radius: 999px; position: relative; outline: none; cursor: pointer; border: 1px solid ${({ theme }) => theme.colors.border}; background: #e5e7eb; }
  input:checked { background: ${({ theme }) => theme.colors.primary }; border-color: ${({ theme }) => theme.colors.primary }; }
  input::after { content: ''; position: absolute; top: 50%; left: 2px; transform: translateY(-50%); width: 20px; height: 20px; border-radius: 50%; background: #ffffff; box-shadow: 0 1px 3px rgba(0,0,0,0.2); transition: left .2s ease; }
  input:checked::after { left: 20px; }
`

const SectionTitle = styled.h3`
  margin: 8px 0 4px; font-size: 1.05rem; color: ${({ theme }) => theme.colors.text };
`

const SaveInfo = styled.span`
  font-size: 0.85rem; color: ${({ theme }) => theme.colors.muted };
`

const STORAGE_KEY = 'userProfile'

export default function Profile() {
  const [form, setForm] = useState({
    name: 'Usuário',
    email: 'usuario@empresa.com',
    phone: '',
    role: 'Administrador',
    avatarUrl: '',
    bio: '',
    prefs: { notifications: true, compactMode: false },
  })
  const [saving, setSaving] = useState(false)
  const [savedAt, setSavedAt] = useState('')

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        setForm(prev => ({ ...prev, ...parsed, prefs: { ...prev.prefs, ...(parsed.prefs || {}) } }))
      }
    } catch {}
  }, [])

  const onSubmit = (e) => {
    e.preventDefault()
    try {
      setSaving(true)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(form))
    } finally {
      setSaving(false)
      const d = new Date(); setSavedAt(`${d.toLocaleDateString()} ${d.toLocaleTimeString()}`)
    }
  }

  const initials = (form.name || 'U').split(' ').map(w => w[0]).slice(0,2).join('').toUpperCase()

  return (
    <Page>
      <h2>Perfil do Usuário</h2>
      <ProfileHeader>
        <HeaderContent>
          <Avatar>
            {form.avatarUrl ? <img src={form.avatarUrl} alt="Avatar" /> : initials}
          </Avatar>
          <Summary>
            <div className="name">{form.name || 'Usuário'}</div>
            <div className="role">{form.role || '—'}</div>
            <div className="email">{form.email || '—'}</div>
          </Summary>
        </HeaderContent>
      </ProfileHeader>
      <Card>
        <form onSubmit={onSubmit}>
          <Row style={{ gridTemplateColumns: '1fr' }}>
            <div>
              <Field>
                <label>Nome</label>
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
              </Field>
              <Field>
                <label>E-mail</label>
                <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
              </Field>
              <Field>
                <label>Telefone</label>
                <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="(31) 99999-9999" />
              </Field>
              <Field>
                <label>Foto (URL)</label>
                <input value={form.avatarUrl} onChange={e => setForm({ ...form, avatarUrl: e.target.value })} placeholder="https://..." />
              </Field>
              <Button $size="sm" $variant="secondary" type="button" onClick={() => setForm({ ...form, avatarUrl: '' })}>Remover foto</Button>
            </div>
          </Row>

          <Row style={{ gridTemplateColumns: '1fr' }}>
            <Field>
              <label>Cargo</label>
              <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
                <option>Administrador</option>
                <option>Gestor</option>
                <option>Vendedor</option>
                <option>Financeiro</option>
              </select>
            </Field>
          </Row>

          <Row style={{ gridTemplateColumns: '1fr' }}>
            <Field>
              <label>Bio</label>
              <textarea rows={3} value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} placeholder="Breve descrição" />
            </Field>
          </Row>

          <SectionTitle>Preferências</SectionTitle>
          <Prefs>
            <Toggle>
              <span>Receber notificações por e-mail</span>
              <input type="checkbox" checked={form.prefs.notifications} onChange={e => setForm({ ...form, prefs: { ...form.prefs, notifications: e.target.checked } })} />
            </Toggle>
            <Toggle>
              <span>Modo compacto nas listas</span>
              <input type="checkbox" checked={form.prefs.compactMode} onChange={e => setForm({ ...form, prefs: { ...form.prefs, compactMode: e.target.checked } })} />
            </Toggle>
          </Prefs>

          <Actions>
            <SaveInfo>{savedAt && `Última atualização: ${savedAt}`}</SaveInfo>
            <Button type="submit" $variant="primary" disabled={saving}>{saving ? 'Salvando...' : 'Salvar alterações'}</Button>
          </Actions>
        </form>
      </Card>
    </Page>
  )
}