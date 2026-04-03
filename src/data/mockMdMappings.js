/**
 * 담당MD 매핑 Mock 데이터
 *
 * mappingType:
 *   VENDOR_DEFAULT  - 업체 전체 기본 (MD_LINK_TYPE=20, P_MD_LINK_TYPE=0)
 *   VENDOR_EXCEPTION - 업체+분류 예외  (MD_LINK_TYPE=20, P_MD_LINK_TYPE=10)
 *   CATEGORY_DEFAULT - 분류 기본값    (MD_LINK_TYPE=10, P_MD_LINK_TYPE=0)
 *
 * scopeType: ALL | CAT | LARGE | MID
 */
export const MOCK_MD_MAPPINGS = [
  // ── V001 삼성전자 ──────────────────────────────
  {
    id: 1, vendorCode: 'V001', vendorName: '삼성전자㈜',
    scopeType: 'ALL', catCode: null, catNm: null, largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD001', mdManNm: '김민준', asManId: 'MD003', asManNm: '박지호',
    mappingType: 'VENDOR_DEFAULT', modifyDate: '2025-01-10',
  },
  {
    id: 2, vendorCode: 'V001', vendorName: '삼성전자㈜',
    scopeType: 'LARGE', catCode: 50, catNm: '가전/디지털', largeCode: 35, largeNm: '컴퓨터/주변기기', midCode: null, midNm: null,
    mdManId: 'MD002', mdManNm: '이서연', asManId: null, asManNm: null,
    mappingType: 'VENDOR_EXCEPTION', modifyDate: '2025-02-03',
  },
  {
    id: 3, vendorCode: 'V001', vendorName: '삼성전자㈜',
    scopeType: 'LARGE', catCode: 50, catNm: '가전/디지털', largeCode: 15, largeNm: '모바일/통신기기', midCode: null, midNm: null,
    mdManId: 'MD002', mdManNm: '이서연', asManId: null, asManNm: null,
    mappingType: 'VENDOR_EXCEPTION', modifyDate: '2025-02-03',
  },

  // ── V002 LG전자 ────────────────────────────────
  {
    id: 4, vendorCode: 'V002', vendorName: 'LG전자㈜',
    scopeType: 'ALL', catCode: null, catNm: null, largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD001', mdManNm: '김민준', asManId: 'MD003', asManNm: '박지호',
    mappingType: 'VENDOR_DEFAULT', modifyDate: '2025-01-10',
  },

  // ── V003 농심 ──────────────────────────────────
  {
    id: 5, vendorCode: 'V003', vendorName: '농심㈜',
    scopeType: 'ALL', catCode: null, catNm: null, largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD004', mdManNm: '최유진', asManId: null, asManNm: null,
    mappingType: 'VENDOR_DEFAULT', modifyDate: '2024-11-20',
  },
  {
    id: 6, vendorCode: 'V003', vendorName: '농심㈜',
    scopeType: 'LARGE', catCode: 70, catNm: '가공식품', largeCode: 25, largeNm: '냉동식품', midCode: null, midNm: null,
    mdManId: 'MD005', mdManNm: '정현우', asManId: null, asManNm: null,
    mappingType: 'VENDOR_EXCEPTION', modifyDate: '2025-03-01',
  },

  // ── V004 오리온 ────────────────────────────────
  {
    id: 7, vendorCode: 'V004', vendorName: '오리온㈜',
    scopeType: 'ALL', catCode: null, catNm: null, largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD004', mdManNm: '최유진', asManId: null, asManNm: null,
    mappingType: 'VENDOR_DEFAULT', modifyDate: '2024-11-20',
  },

  // ── V005 CJ제일제당 ────────────────────────────
  {
    id: 8, vendorCode: 'V005', vendorName: 'CJ제일제당㈜',
    scopeType: 'ALL', catCode: null, catNm: null, largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD004', mdManNm: '최유진', asManId: 'MD005', asManNm: '정현우',
    mappingType: 'VENDOR_DEFAULT', modifyDate: '2025-01-05',
  },
  {
    id: 9, vendorCode: 'V005', vendorName: 'CJ제일제당㈜',
    scopeType: 'LARGE', catCode: 70, catNm: '가공식품', largeCode: 86, largeNm: '즉석/편의식품', midCode: null, midNm: null,
    mdManId: 'MD005', mdManNm: '정현우', asManId: null, asManNm: null,
    mappingType: 'VENDOR_EXCEPTION', modifyDate: '2025-01-15',
  },
  {
    id: 10, vendorCode: 'V005', vendorName: 'CJ제일제당㈜',
    scopeType: 'LARGE', catCode: 70, catNm: '가공식품', largeCode: 25, largeNm: '냉동식품', midCode: null, midNm: null,
    mdManId: 'MD005', mdManNm: '정현우', asManId: null, asManNm: null,
    mappingType: 'VENDOR_EXCEPTION', modifyDate: '2025-01-15',
  },
  {
    id: 11, vendorCode: 'V005', vendorName: 'CJ제일제당㈜',
    scopeType: 'CAT', catCode: 65, catNm: '신선식품', largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD006', mdManNm: '강미래', asManId: null, asManNm: null,
    mappingType: 'VENDOR_EXCEPTION', modifyDate: '2025-02-10',
  },

  // ── V006 유한킴벌리 ────────────────────────────
  {
    id: 12, vendorCode: 'V006', vendorName: '유한킴벌리㈜',
    scopeType: 'ALL', catCode: null, catNm: null, largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD007', mdManNm: '윤성훈', asManId: null, asManNm: null,
    mappingType: 'VENDOR_DEFAULT', modifyDate: '2025-01-08',
  },

  // ── V007 애경산업 ──────────────────────────────
  {
    id: 13, vendorCode: 'V007', vendorName: '애경산업㈜',
    scopeType: 'ALL', catCode: null, catNm: null, largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD007', mdManNm: '윤성훈', asManId: null, asManNm: null,
    mappingType: 'VENDOR_DEFAULT', modifyDate: '2025-01-08',
  },
  {
    id: 14, vendorCode: 'V007', vendorName: '애경산업㈜',
    scopeType: 'LARGE', catCode: 30, catNm: '뷰티', largeCode: 10, largeNm: '기초화장품', midCode: null, midNm: null,
    mdManId: 'MD008', mdManNm: '한나리', asManId: null, asManNm: null,
    mappingType: 'VENDOR_EXCEPTION', modifyDate: '2025-02-20',
  },

  // ── V008 아모레퍼시픽 ──────────────────────────
  {
    id: 15, vendorCode: 'V008', vendorName: '아모레퍼시픽㈜',
    scopeType: 'ALL', catCode: null, catNm: null, largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD008', mdManNm: '한나리', asManId: null, asManNm: null,
    mappingType: 'VENDOR_DEFAULT', modifyDate: '2024-12-01',
  },

  // ── V009 LF ────────────────────────────────────
  {
    id: 16, vendorCode: 'V009', vendorName: 'LF㈜',
    scopeType: 'ALL', catCode: null, catNm: null, largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD009', mdManNm: '임태양', asManId: null, asManNm: null,
    mappingType: 'VENDOR_DEFAULT', modifyDate: '2024-12-15',
  },
  {
    id: 17, vendorCode: 'V009', vendorName: 'LF㈜',
    scopeType: 'LARGE', catCode: 10, catNm: '패션', largeCode: 40, largeNm: '여성의류', midCode: null, midNm: null,
    mdManId: 'MD010', mdManNm: '조은별', asManId: null, asManNm: null,
    mappingType: 'VENDOR_EXCEPTION', modifyDate: '2025-01-20',
  },

  // ── V010 나이키코리아 ──────────────────────────
  {
    id: 18, vendorCode: 'V010', vendorName: '나이키코리아㈜',
    scopeType: 'ALL', catCode: null, catNm: null, largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD009', mdManNm: '임태양', asManId: null, asManNm: null,
    mappingType: 'VENDOR_DEFAULT', modifyDate: '2024-12-15',
  },
  {
    id: 19, vendorCode: 'V010', vendorName: '나이키코리아㈜',
    scopeType: 'LARGE', catCode: 20, catNm: '스포츠/레저', largeCode: 35, largeNm: '등산', midCode: null, midNm: null,
    mdManId: 'MD010', mdManNm: '조은별', asManId: null, asManNm: null,
    mappingType: 'VENDOR_EXCEPTION', modifyDate: '2025-01-20',
  },

  // ── V011 아디다스코리아 ────────────────────────
  {
    id: 20, vendorCode: 'V011', vendorName: '아디다스코리아㈜',
    scopeType: 'ALL', catCode: null, catNm: null, largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD009', mdManNm: '임태양', asManId: null, asManNm: null,
    mappingType: 'VENDOR_DEFAULT', modifyDate: '2024-12-15',
  },

  // ── V012 한국코카콜라 ──────────────────────────
  {
    id: 21, vendorCode: 'V012', vendorName: '한국코카콜라㈜',
    scopeType: 'ALL', catCode: null, catNm: null, largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD004', mdManNm: '최유진', asManId: null, asManNm: null,
    mappingType: 'VENDOR_DEFAULT', modifyDate: '2025-01-10',
  },
  {
    id: 22, vendorCode: 'V012', vendorName: '한국코카콜라㈜',
    scopeType: 'MID', catCode: 70, catNm: '가공식품', largeCode: 70, largeNm: '음료류', midCode: 10, midNm: '기능성/건강음료',
    mdManId: 'MD005', mdManNm: '정현우', asManId: null, asManNm: null,
    mappingType: 'VENDOR_EXCEPTION', modifyDate: '2025-02-14',
  },

  // ── V013 롯데제과 ──────────────────────────────
  {
    id: 23, vendorCode: 'V013', vendorName: '롯데제과㈜',
    scopeType: 'ALL', catCode: null, catNm: null, largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD004', mdManNm: '최유진', asManId: null, asManNm: null,
    mappingType: 'VENDOR_DEFAULT', modifyDate: '2025-01-10',
  },

  // ── V014 오뚜기 ────────────────────────────────
  {
    id: 24, vendorCode: 'V014', vendorName: '오뚜기㈜',
    scopeType: 'ALL', catCode: null, catNm: null, largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD004', mdManNm: '최유진', asManId: 'MD005', asManNm: '정현우',
    mappingType: 'VENDOR_DEFAULT', modifyDate: '2025-01-08',
  },

  // ── V015 동원F&B ────────────────────────────────
  {
    id: 25, vendorCode: 'V015', vendorName: '동원F&B㈜',
    scopeType: 'ALL', catCode: null, catNm: null, largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD006', mdManNm: '강미래', asManId: null, asManNm: null,
    mappingType: 'VENDOR_DEFAULT', modifyDate: '2025-02-01',
  },
  {
    id: 26, vendorCode: 'V015', vendorName: '동원F&B㈜',
    scopeType: 'CAT', catCode: 65, catNm: '신선식품', largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD005', mdManNm: '정현우', asManId: null, asManNm: null,
    mappingType: 'VENDOR_EXCEPTION', modifyDate: '2025-02-15',
  },

  // ── V016 이케아코리아 ──────────────────────────
  {
    id: 27, vendorCode: 'V016', vendorName: '이케아코리아㈜',
    scopeType: 'ALL', catCode: null, catNm: null, largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD007', mdManNm: '윤성훈', asManId: null, asManNm: null,
    mappingType: 'VENDOR_DEFAULT', modifyDate: '2025-01-05',
  },

  // ── V017 한샘 ──────────────────────────────────
  {
    id: 28, vendorCode: 'V017', vendorName: '한샘㈜',
    scopeType: 'ALL', catCode: null, catNm: null, largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD007', mdManNm: '윤성훈', asManId: null, asManNm: null,
    mappingType: 'VENDOR_DEFAULT', modifyDate: '2025-01-05',
  },
  {
    id: 29, vendorCode: 'V017', vendorName: '한샘㈜',
    scopeType: 'LARGE', catCode: 45, catNm: '가구/인테리어', largeCode: 55, largeNm: '침구세트', midCode: null, midNm: null,
    mdManId: 'MD006', mdManNm: '강미래', asManId: null, asManNm: null,
    mappingType: 'VENDOR_EXCEPTION', modifyDate: '2025-02-25',
  },

  // ── V018 락앤락 ────────────────────────────────
  {
    id: 30, vendorCode: 'V018', vendorName: '락앤락㈜',
    scopeType: 'ALL', catCode: null, catNm: null, largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD007', mdManNm: '윤성훈', asManId: null, asManNm: null,
    mappingType: 'VENDOR_DEFAULT', modifyDate: '2025-01-05',
  },

  // ── V019 노스페이스코리아 ──────────────────────
  {
    id: 31, vendorCode: 'V019', vendorName: '노스페이스코리아㈜',
    scopeType: 'ALL', catCode: null, catNm: null, largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD009', mdManNm: '임태양', asManId: 'MD010', asManNm: '조은별',
    mappingType: 'VENDOR_DEFAULT', modifyDate: '2025-01-12',
  },

  // ── V020 필립스코리아 ──────────────────────────
  {
    id: 32, vendorCode: 'V020', vendorName: '필립스코리아㈜',
    scopeType: 'ALL', catCode: null, catNm: null, largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD001', mdManNm: '김민준', asManId: null, asManNm: null,
    mappingType: 'VENDOR_DEFAULT', modifyDate: '2025-01-08',
  },
  {
    id: 33, vendorCode: 'V020', vendorName: '필립스코리아㈜',
    scopeType: 'LARGE', catCode: 30, catNm: '뷰티', largeCode: 20, largeNm: '이미용기기', midCode: null, midNm: null,
    mdManId: 'MD008', mdManNm: '한나리', asManId: null, asManNm: null,
    mappingType: 'VENDOR_EXCEPTION', modifyDate: '2025-02-18',
  },

  // ── 분류 기본값 (업체 없음) ────────────────────
  {
    id: 34, vendorCode: null, vendorName: null,
    scopeType: 'LARGE', catCode: 70, catNm: '가공식품', largeCode: 89, largeNm: '커피/코코아', midCode: null, midNm: null,
    mdManId: 'MD004', mdManNm: '최유진', asManId: null, asManNm: null,
    mappingType: 'CATEGORY_DEFAULT', modifyDate: '2024-08-11',
  },
  {
    id: 35, vendorCode: null, vendorName: null,
    scopeType: 'LARGE', catCode: 40, catNm: '생활용품', largeCode: 95, largeNm: '주방용품', midCode: null, midNm: null,
    mdManId: 'MD007', mdManNm: '윤성훈', asManId: null, asManNm: null,
    mappingType: 'CATEGORY_DEFAULT', modifyDate: '2024-08-11',
  },
  {
    id: 36, vendorCode: null, vendorName: null,
    scopeType: 'CAT', catCode: 10, catNm: '패션', largeCode: null, largeNm: null, midCode: null, midNm: null,
    mdManId: 'MD009', mdManNm: '임태양', asManId: 'MD010', asManNm: '조은별',
    mappingType: 'CATEGORY_DEFAULT', modifyDate: '2024-08-11',
  },
]

/** 적용범위 레이블 */
export function getScopeLabel(row) {
  if (row.scopeType === 'ALL')   return '전체'
  if (row.scopeType === 'CAT')   return row.catNm
  if (row.scopeType === 'LARGE') return `${row.catNm} > ${row.largeNm}`
  if (row.scopeType === 'MID')   return `${row.catNm} > ${row.largeNm} > ${row.midNm}`
  return '-'
}

/** 유형 배지 */
export const MAPPING_TYPE_META = {
  VENDOR_DEFAULT:   { label: '업체기본', badgeClass: 'badge badge-blue' },
  VENDOR_EXCEPTION: { label: '분류예외', badgeClass: 'badge badge-orange' },
  CATEGORY_DEFAULT: { label: '분류기본', badgeClass: 'badge badge-gray' },
}
