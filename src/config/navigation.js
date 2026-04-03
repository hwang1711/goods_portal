import {
  LayoutDashboard,
  UserCog,
  Package,
  Warehouse,
  Tag,
  BarChart3,
} from 'lucide-react'

/**
 * 메뉴 구조 단일 진실 공급원 (Single Source of Truth)
 * 새 도메인 추가 시 이 배열에 항목을 추가하면
 * Sidebar, HomePage, TopBar 브레드크럼이 자동으로 반영됩니다.
 */
export const NAV_CONFIG = [
  {
    key: 'online-md',
    label: '온라인상품 MD설정',
    icon: UserCog,
    color: 'pink',
    description: '온라인상품 담당MD 매핑 조회/변경',
    children: [
      { key: 'mapping', label: '담당MD 조회/변경', path: '/online-md/mapping' },
    ],
  },
  {
    key: 'products',
    label: '상품 관리',
    icon: Package,
    color: 'indigo',
    description: '상품 등록 및 목록 조회',
    children: [
      { key: 'register', label: '상품 등록', path: '/products/register' },
      { key: 'list',     label: '상품 조회', path: '/products/list' },
    ],
  },
  {
    key: 'inventory',
    label: '재고 관리',
    icon: Warehouse,
    color: 'emerald',
    description: '재고 현황 조회 및 조정',
    children: [
      { key: 'status', label: '재고 현황', path: '/inventory/status' },
      { key: 'adjust', label: '재고 조정', path: '/inventory/adjust' },
    ],
  },
  {
    key: 'pricing',
    label: '가격 관리',
    icon: Tag,
    color: 'amber',
    description: '가격 조회 및 변경',
    children: [
      { key: 'list',   label: '가격 목록', path: '/pricing/list' },
      { key: 'change', label: '가격 변경', path: '/pricing/change' },
    ],
  },
  {
    key: 'reports',
    label: '리포트',
    icon: BarChart3,
    color: 'purple',
    description: '상품 및 판매 현황 리포트',
    children: [
      { key: 'sales',   label: '판매 현황', path: '/reports/sales' },
      { key: 'product', label: '상품 분석', path: '/reports/product' },
    ],
  },
]

export const HOME_NAV = {
  key: 'home',
  label: '홈',
  icon: LayoutDashboard,
  path: '/',
}
