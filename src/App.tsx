import { Navigate, Route, Routes } from 'react-router'
import { DesignSystemPage } from '@/pages/design-system-page'
import { StorefrontPage } from '@/pages/storefront-page'

function App() {
  return (
    <Routes>
      <Route path="/" element={<StorefrontPage />} />
      <Route path="/design-system" element={<DesignSystemPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
