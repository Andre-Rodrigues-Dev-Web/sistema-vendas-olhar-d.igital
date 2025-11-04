import styled from 'styled-components'
import { useEffect, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { useProducts } from '../context/ProductContext'

const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px; padding: 16px; max-width: 900px;
`

const Grid = styled.div`
  display: grid; grid-template-columns: 2fr 1fr; gap: 12px;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`

const Header = styled.div`
  display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;
`

const Badges = styled.div`
  display: flex; gap: 8px; align-items: center; flex-wrap: wrap;
`

const Badge = styled.span`
  display: inline-flex; align-items: center; gap: 6px;
  padding: 6px 10px; border-radius: 999px; font-size: 12px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ $variant, theme }) => $variant === 'success' ? '#dcfce7' : $variant === 'warning' ? '#fef9c3' : '#f1f5f9'};
  color: ${({ theme }) => theme.colors.text};
`

const Section = styled.div`
  margin-top: 12px;
  h3 { margin: 0 0 8px 0; color: ${({ theme }) => theme.colors.muted }; }
`

const InfoRow = styled.div`
  display: grid; grid-template-columns: 1fr 1fr; gap: 12px;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`

const DescriptionBox = styled.div`
  background: #fff; border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 8px; padding: 12px;
`

const Gallery = styled.div`
  display: grid; grid-template-columns: 1fr; gap: 12px;
`

const MainImage = styled.div`
  width: 100%; aspect-ratio: 4/3; border-radius: 8px; overflow: hidden; border: 1px solid ${({ theme }) => theme.colors.border}; background: #f1f5f9;
  img { width: 100%; height: 100%; object-fit: cover; display: block; }
`

const Thumbs = styled.div`
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;
  @media (max-width: 768px) { grid-template-columns: repeat(3, 1fr); }
  div { border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 8px; overflow: hidden; background: #fff; }
  img { width: 100%; height: 80px; object-fit: cover; display: block; }
`

export default function ProductDetail() {
  const { id } = useParams()
  const { selected, fetchProduct, loading, error } = useProducts()

  useEffect(() => { fetchProduct(id) }, [id])

  const formatter = useMemo(() => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }), [])
  const mainImg = useMemo(() => {
    const imgs = (selected?.images || [])
    const primary = imgs.find(i => Number(i.is_main) === 1)
    return primary?.image_url || imgs[0]?.image_url || 'https://via.placeholder.com/600x450?text=Imagem'
  }, [selected])

  return (
    <Card>
      <Header>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <h2 style={{ margin: 0 }}>Produto #{id}</h2>
          {selected && (
            <Badges>
              <Badge $variant={selected.active ? 'success' : 'warning'}>{selected.active ? 'Ativo' : 'Inativo'}</Badge>
              {selected.sku && <Badge>SKU: {selected.sku}</Badge>}
              <Badge>Estoque: {selected.stock ?? 0}</Badge>
              <Badge>Preço: {selected.price != null ? formatter.format(Number(selected.price)) : '-'}</Badge>
            </Badges>
          )}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button as={Link} to="/products" $variant="secondary">Voltar</Button>
          <Button as={Link} to={`/products/${id}/edit`} $variant="primary">Editar</Button>
        </div>
      </Header>
      {loading && <p>Carregando...</p>}
      {error && <p style={{ color: '#ef4444' }}>{error}</p>}
      {selected && (
        <Grid>
          <div>
            <Section>
              <h3>Informações</h3>
              <InfoRow>
                <div>
                  <p><strong>Nome:</strong><br /> {selected.name}</p>
                </div>
                <div>
                  <p><strong>Slug:</strong><br /> {selected.slug}</p>
                </div>
                <div>
                  <p><strong>Marca:</strong><br /> {selected.brand || '-'}</p>
                </div>
                <div>
                  <p><strong>Dimensões:</strong><br /> {selected.dimensions || '-'}</p>
                </div>
              </InfoRow>
            </Section>
            <Section>
              <h3>Descrição</h3>
              {selected.description ? (
                <DescriptionBox dangerouslySetInnerHTML={{ __html: selected.description }} />
              ) : (
                <DescriptionBox style={{ color: '#94a3b8' }}>Sem descrição</DescriptionBox>
              )}
            </Section>
            <Section>
              <h3>Atributos</h3>
              {(selected.attributes || []).length > 0 ? (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                  {(selected.attributes || []).map((a, i) => (
                    <div key={i} style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 8, padding: 8 }}>
                      <strong>{a.name}:</strong> {a.value}
                    </div>
                  ))}
                </div>
              ) : (
                <DescriptionBox style={{ color: '#94a3b8' }}>Sem atributos</DescriptionBox>
              )}
            </Section>
          </div>
          <div>
            <Section>
              <h3>Imagens</h3>
              <Gallery>
                <MainImage>
                  <img src={mainImg} alt={selected.name} loading="lazy" />
                </MainImage>
                <Thumbs>
                  {(selected.images || []).map((img, i) => (
                    <div key={i}>
                      <img src={img.image_url} alt={`${selected.name} ${i+1}`} loading="lazy" />
                      <div style={{ padding: 6, fontSize: 12, color: '#64748b' }}>#{img.sort_order} {Number(img.is_main) === 1 ? '· principal' : ''}</div>
                    </div>
                  ))}
                </Thumbs>
              </Gallery>
            </Section>
          </div>
        </Grid>
      )}
    </Card>
  )
}