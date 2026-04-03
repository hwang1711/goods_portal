import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from '@/components/layout/Layout'

// Pages
import HomePage from '@/pages/HomePage'

// 온라인상품 MD설정
import MdMappingPage from '@/pages/online-md/MdMappingPage'

// 상품 관리
import ProductRegisterPage from '@/pages/products/ProductRegisterPage'
import ProductListPage from '@/pages/products/ProductListPage'

// 재고 관리
import InventoryStatusPage from '@/pages/inventory/InventoryStatusPage'
import InventoryAdjustPage from '@/pages/inventory/InventoryAdjustPage'

// 가격 관리
import PriceListPage from '@/pages/pricing/PriceListPage'
import PriceChangePage from '@/pages/pricing/PriceChangePage'

// 리포트
import ReportSalesPage from '@/pages/reports/ReportSalesPage'
import ReportProductPage from '@/pages/reports/ReportProductPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {/* 홈 */}
          <Route path="/" element={<HomePage />} />

          {/* 온라인상품 MD설정 */}
          <Route path="/online-md/mapping" element={<MdMappingPage />} />

          {/* 상품 관리 */}
          <Route path="/products/register" element={<ProductRegisterPage />} />
          <Route path="/products/list"     element={<ProductListPage />} />

          {/* 재고 관리 */}
          <Route path="/inventory/status"  element={<InventoryStatusPage />} />
          <Route path="/inventory/adjust"  element={<InventoryAdjustPage />} />

          {/* 가격 관리 */}
          <Route path="/pricing/list"      element={<PriceListPage />} />
          <Route path="/pricing/change"    element={<PriceChangePage />} />

          {/* 리포트 */}
          <Route path="/reports/sales"     element={<ReportSalesPage />} />
          <Route path="/reports/product"   element={<ReportProductPage />} />

          {/* fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
