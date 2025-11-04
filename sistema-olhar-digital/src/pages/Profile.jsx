import { useEffect, useState } from 'react'
import { Button } from '../components/ui/Button'
import { Page, Card, ProfileHeader, HeaderContent, Row, Field, Avatar, Summary, Actions, Prefs, Toggle, SectionTitle, SaveInfo } from './Profile.styles'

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