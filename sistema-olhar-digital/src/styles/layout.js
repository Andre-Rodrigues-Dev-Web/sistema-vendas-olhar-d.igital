import styled from 'styled-components'

export const AppShell = styled.div`
  display: grid;
  grid-template-columns: 260px 1fr;
  height: 100%;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

export const Content = styled.div`
  display: grid;
  grid-template-rows: 64px 1fr;
  height: 100%;
`

export const Main = styled.div`
  padding: 16px;
  @media (max-width: 768px) {
    padding-bottom: 88px; /* espaço para a barra móvel */
  }
`