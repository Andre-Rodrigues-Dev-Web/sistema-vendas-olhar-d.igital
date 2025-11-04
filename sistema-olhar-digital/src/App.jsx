import styled, { ThemeProvider, createGlobalStyle } from 'styled-components'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ProductProvider } from './context/ProductContext'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import MobileNav from './components/MobileNav'
import ProductList from './pages/ProductList'
import ProductForm from './pages/ProductForm'
import ProductDetail from './pages/ProductDetail'
import Dashboard from './pages/Dashboard'
import Orders from './pages/Orders'
import Reports from './pages/Reports'
import Suppliers from './pages/Suppliers'
import Customers from './pages/Customers'

const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }
  html, body, #root { height: 100%; }
  body { margin: 0; font-family: Inter, system-ui, Arial, sans-serif; background: ${({ theme }) => theme.colors.bg}; color: ${({ theme }) => theme.colors.text}; }
  a { color: inherit; text-decoration: none; }
  input, select, textarea, button { font-family: inherit; }
`

const theme = {
  colors: {
    bg: '#f5f5f5',
    surface: '#ffffff',
    border: '#e5e7eb',
    primary: '#22c55e',
    danger: '#ef4444',
    text: '#333333',
    muted: '#666666',
  }
}

const AppShell = styled.div`
  display: grid;
  grid-template-columns: 260px 1fr;
  height: 100%;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const Content = styled.div`
  display: grid;
  grid-template-rows: 64px 1fr;
  height: 100%;
`

const Main = styled.div`
  padding: 16px;
  @media (max-width: 768px) {
    padding-bottom: 88px; /* espaço para a barra móvel */
  }
`

function AppLayout({ children }) {
  return (
    <AppShell>
      <Sidebar />
      <Content>
        <Topbar />
        <Main>{children}</Main>
        <MobileNav />
      </Content>
    </AppShell>
  )
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <BrowserRouter>
        <ProductProvider>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<AppLayout><Dashboard /></AppLayout>} />
            <Route path="/orders" element={<AppLayout><Orders /></AppLayout>} />
            <Route path="/reports" element={<AppLayout><Reports /></AppLayout>} />
            <Route path="/suppliers" element={<AppLayout><Suppliers /></AppLayout>} />
            <Route path="/customers" element={<AppLayout><Customers /></AppLayout>} />
            <Route path="/products" element={<AppLayout><ProductList /></AppLayout>} />
            <Route path="/products/create" element={<AppLayout><ProductForm mode="create" /></AppLayout>} />
            <Route path="/products/:id" element={<AppLayout><ProductDetail /></AppLayout>} />
            <Route path="/products/:id/edit" element={<AppLayout><ProductForm mode="edit" /></AppLayout>} />
          </Routes>
        </ProductProvider>
      </BrowserRouter>
    </ThemeProvider>
  )
}
