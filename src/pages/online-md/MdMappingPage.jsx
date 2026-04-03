import { useState, useMemo, useEffect, useRef } from 'react'
import { Search, Plus, Pencil, Trash2, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { MOCK_MD_MAPPINGS } from '@/data/mockMdMappings'
import { MOCK_VENDORS } from '@/data/mockVendors'
import { MOCK_MDS } from '@/data/mockMds'
import { CATEGORY_RAW } from '@/data/categories'

const PAGE_SIZE = 20

/* ── 카테고리 파생 옵션 ── */
function useCatOptions(catCode, largeCode) {
  const catOptions = useMemo(() =>
    [...new Map(CATEGORY_RAW.map(r => [r.cat, { code: r.cat, name: r.catNm }])).values()]
      .sort((a, b) => a.code - b.code), [])

  const largeOptions = useMemo(() => {
    if (!catCode) return []
    const c = Number(catCode)
    return [...new Map(CATEGORY_RAW.filter(r => r.cat === c)
      .map(r => [r.large, { code: r.large, name: r.largeNm }])).values()]
      .sort((a, b) => b.code - a.code)
  }, [catCode])

  const midOptions = useMemo(() => {
    if (!catCode || !largeCode) return []
    const c = Number(catCode), l = Number(largeCode)
    return CATEGORY_RAW.filter(r => r.cat === c && r.large === l)
      .map(r => ({ code: r.mid, name: r.midNm }))
      .sort((a, b) => b.code - a.code)
  }, [catCode, largeCode])

  return { catOptions, largeOptions, midOptions }
}

/* ── 자동완성 인풋 ── */
function AutoComplete({ value, onChange, onSelect, placeholder, items, labelKey = 'name', codeKey = 'code', disabled }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const filtered = items.filter(i =>
    i[labelKey].includes(value) || String(i[codeKey]).includes(value)
  ).slice(0, 10)

  return (
    <div className="autocomplete-wrap" ref={ref}>
      <input
        className="input-field"
        value={value}
        onChange={e => { onChange(e.target.value); setOpen(true) }}
        onFocus={() => setOpen(true)}
        placeholder={placeholder}
        disabled={disabled}
      />
      {open && value && filtered.length > 0 && (
        <div className="autocomplete-list">
          {filtered.map(item => (
            <div key={item[codeKey]} className="autocomplete-item" onMouseDown={() => { onSelect(item); setOpen(false) }}>
              {item[labelKey]}
              <div className="sub">{item[codeKey]}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/* ── 토스트 ── */
function Toast({ toast }) {
  return (
    <div className={`toast ${toast.show ? 'show' : ''} ${toast.type || ''}`}>
      {toast.message}
    </div>
  )
}

/* ══════════════════════════════════════════════
   메인 페이지
══════════════════════════════════════════════ */
export default function MdMappingPage() {
  const [data, setData] = useState(MOCK_MD_MAPPINGS)
  const [filters, setFilters] = useState({ vendorSearch: '', mdSearch: '', catCode: '', largeCode: '', midCode: '' })
  const [applied, setApplied] = useState(null) // null = 미조회
  const [selectedIds, setSelectedIds] = useState(new Set())
  const [selectedCatKeys, setSelectedCatKeys] = useState(new Set())
  const [page, setPage] = useState(1)
  const [bulkModal, setBulkModal] = useState(false)
  const [bulkForm, setBulkForm] = useState({ mdManId: '', mdManNm: '', asManId: '', asManNm: '' })
  const [editPanel, setEditPanel] = useState(false)
  const [editTarget, setEditTarget] = useState(null)
  const [toast, setToast] = useState({ show: false, message: '', type: '' })
  const [viewMode, setViewMode] = useState('vendor')

  const { catOptions, largeOptions, midOptions } = useCatOptions(filters.catCode, filters.largeCode)
  const { catOptions: eCatOpts, largeOptions: eLargeOpts, midOptions: eMidOpts } = useCatOptions(
    editTarget?.catCode, editTarget?.largeCode
  )

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type })
    setTimeout(() => setToast(t => ({ ...t, show: false })), 2500)
  }

  /* ── 필터 적용 ── */
  const handleSearch = () => {
    setApplied({ ...filters })
    setSelectedIds(new Set())
    setPage(1)
  }

  const handleReset = () => {
    setFilters({ vendorSearch: '', mdSearch: '', catCode: '', largeCode: '', midCode: '' })
    setApplied(null)
    setSelectedIds(new Set())
    setPage(1)
  }

  /* ── 필터링된 결과 ── */
  const filtered = useMemo(() => {
    if (!applied) return []
    const { vendorSearch, mdSearch, catCode, largeCode, midCode } = applied

    return data.filter(row => {
      if (vendorSearch) {
        const q = vendorSearch.toLowerCase()
        if (!(row.vendorName?.toLowerCase().includes(q) || row.vendorCode?.toLowerCase().includes(q))) return false
      }
      if (mdSearch) {
        const q = mdSearch.toLowerCase()
        if (!(row.mdManNm?.toLowerCase().includes(q) || row.asManNm?.toLowerCase().includes(q))) return false
      }
      if (catCode) {
        if (row.catCode && row.catCode !== Number(catCode)) return false
      }
      if (largeCode) {
        if (row.largeCode && row.largeCode !== Number(largeCode)) return false
      }
      if (midCode) {
        if (row.midCode && row.midCode !== Number(midCode)) return false
      }
      return true
    })
  }, [data, applied])

  /* ── 그룹핑 ── */
  const grouped = useMemo(() => {
    const groups = new Map()
    filtered.forEach(row => {
      const key = row.vendorCode ?? `__cat__${row.id}`
      if (!groups.has(key)) groups.set(key, [])
      groups.get(key).push(row)
    })
    groups.forEach(rows => {
      rows.sort((a, b) => {
        if (a.mappingType === 'VENDOR_DEFAULT') return -1
        if (b.mappingType === 'VENDOR_DEFAULT') return 1
        return 0
      })
    })
    return [...groups.values()]
  }, [filtered])

  /* ── 분류별: 전체 중분류 + 유효 담당MD 계산 ── */
  const catMdView = useMemo(() => {
    if (!applied) return []
    const { catCode, largeCode, midCode, mdSearch } = applied

    let base = CATEGORY_RAW
    if (catCode)   base = base.filter(r => r.cat   === Number(catCode))
    if (largeCode) base = base.filter(r => r.large === Number(largeCode))
    if (midCode)   base = base.filter(r => r.mid   === Number(midCode))

    return base.map(r => {
      const midMatch   = data.find(m => m.mappingType === 'CATEGORY_DEFAULT' && m.scopeType === 'MID'
        && m.catCode === r.cat && m.largeCode === r.large && m.midCode === r.mid)
      const largeMatch = !midMatch && data.find(m => m.mappingType === 'CATEGORY_DEFAULT' && m.scopeType === 'LARGE'
        && m.catCode === r.cat && m.largeCode === r.large)
      const catMatch   = !midMatch && !largeMatch && data.find(m => m.mappingType === 'CATEGORY_DEFAULT'
        && m.scopeType === 'CAT' && m.catCode === r.cat)
      const eff = midMatch || largeMatch || catMatch || null
      return {
        key: `${r.cat}-${r.large}-${r.mid}`,
        cat: r.cat, catNm: r.catNm,
        large: r.large, largeNm: r.largeNm,
        mid: r.mid, midNm: r.midNm,
        mdManId: eff?.mdManId || null, mdManNm: eff?.mdManNm || null,
        asManId: eff?.asManId || null, asManNm: eff?.asManNm || null,
        modifyDate: eff?.modifyDate || null,
        effectiveLevel: midMatch ? 'MID' : largeMatch ? 'LARGE' : catMatch ? 'CAT' : null,
      }
    }).filter(r => {
      if (!mdSearch) return true
      const q = mdSearch.toLowerCase()
      return r.mdManNm?.toLowerCase().includes(q) || r.asManNm?.toLowerCase().includes(q)
    })
  }, [data, applied])

  /* ── 페이지네이션 (행 기준) ── */
  const activeFlatRows = viewMode === 'vendor' ? grouped.flat() : catMdView
  const totalPages = Math.ceil(activeFlatRows.length / PAGE_SIZE)
  const pagedRows = activeFlatRows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  /* ── 선택 ── */
  const toggleSelect = (id) => {
    setSelectedIds(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const toggleVendorGroup = (rows) => {
    const ids = rows.map(r => r.id)
    const allSelected = ids.every(id => selectedIds.has(id))
    setSelectedIds(prev => {
      const next = new Set(prev)
      allSelected ? ids.forEach(id => next.delete(id)) : ids.forEach(id => next.add(id))
      return next
    })
  }

  const toggleAll = () => {
    const ids = pagedRows.map(r => r.id)
    const allSelected = ids.every(id => selectedIds.has(id))
    setSelectedIds(prev => {
      const next = new Set(prev)
      allSelected ? ids.forEach(id => next.delete(id)) : ids.forEach(id => next.add(id))
      return next
    })
  }

  const selectedCount = [...selectedIds].filter(id => pagedRows.find(r => r.id === id)).length
  const isAllPageSelected = pagedRows.length > 0 && pagedRows.every(r => selectedIds.has(r.id))

  const toggleCatKey = (key) => {
    setSelectedCatKeys(prev => { const n = new Set(prev); n.has(key) ? n.delete(key) : n.add(key); return n })
  }
  const toggleAllCat = () => {
    const keys = pagedRows.map(r => r.key)
    const allSel = keys.every(k => selectedCatKeys.has(k))
    setSelectedCatKeys(prev => {
      const n = new Set(prev)
      allSel ? keys.forEach(k => n.delete(k)) : keys.forEach(k => n.add(k))
      return n
    })
  }
  const selectedCatCount = pagedRows.filter(r => selectedCatKeys.has(r.key)).length
  const isAllCatPageSelected = pagedRows.length > 0 && pagedRows.every(r => selectedCatKeys.has(r.key))

  const totalCount = viewMode === 'vendor' ? filtered.length : catMdView.length

  /* ── 일괄변경 ── */
  const handleBulkChange = () => {
    if (!bulkForm.mdManId) { showToast('담당MD를 선택해 주세요.', 'error'); return }
    const ids = [...selectedIds]
    setData(prev => prev.map(row => {
      if (!ids.includes(row.id)) return row
      return {
        ...row,
        mdManId: bulkForm.mdManId, mdManNm: bulkForm.mdManNm,
        ...(bulkForm.asManId ? { asManId: bulkForm.asManId, asManNm: bulkForm.asManNm } : {}),
        modifyDate: new Date().toISOString().slice(0, 10),
      }
    }))
    setSelectedIds(new Set())
    setBulkModal(false)
    setBulkForm({ mdManId: '', mdManNm: '', asManId: '', asManNm: '' })
    showToast(`${ids.length}건 담당MD가 변경되었습니다.`)
  }

  /* ── 분류별 일괄변경: 중분류별 CATEGORY_DEFAULT 생성/수정 ── */
  const handleCatBulkChange = () => {
    if (!bulkForm.mdManId) { showToast('담당MD를 선택해 주세요.', 'error'); return }
    const now = new Date().toISOString().slice(0, 10)
    const keys = [...selectedCatKeys]
    const selectedRows = catMdView.filter(r => keys.includes(r.key))

    setData(prev => {
      let updated = [...prev]
      let nextId = Math.max(...updated.map(r => r.id)) + 1
      selectedRows.forEach(r => {
        const existIdx = updated.findIndex(m =>
          m.mappingType === 'CATEGORY_DEFAULT' && m.scopeType === 'MID' &&
          m.catCode === r.cat && m.largeCode === r.large && m.midCode === r.mid
        )
        const patch = {
          mdManId: bulkForm.mdManId, mdManNm: bulkForm.mdManNm,
          asManId: bulkForm.asManId || null, asManNm: bulkForm.asManNm || null,
          modifyDate: now,
        }
        if (existIdx >= 0) {
          updated[existIdx] = { ...updated[existIdx], ...patch }
        } else {
          updated.push({
            id: nextId++,
            vendorCode: null, vendorName: null,
            scopeType: 'MID',
            catCode: r.cat, catNm: r.catNm,
            largeCode: r.large, largeNm: r.largeNm,
            midCode: r.mid, midNm: r.midNm,
            mappingType: 'CATEGORY_DEFAULT',
            ...patch,
          })
        }
      })
      return updated
    })
    setSelectedCatKeys(new Set())
    setBulkModal(false)
    setBulkForm({ mdManId: '', mdManNm: '', asManId: '', asManNm: '' })
    showToast(`${keys.length}건 담당MD가 변경되었습니다.`)
  }

  /* ── 삭제 ── */
  const handleDelete = (id) => {
    if (!window.confirm('해당 담당MD 설정을 삭제하시겠습니까?')) return
    setData(prev => prev.filter(r => r.id !== id))
    setSelectedIds(prev => { const n = new Set(prev); n.delete(id); return n })
    showToast('삭제되었습니다.')
  }

  const handleBulkDelete = () => {
    if (!window.confirm(`선택된 ${selectedCount}건을 삭제하시겠습니까?`)) return
    const ids = [...selectedIds]
    setData(prev => prev.filter(r => !ids.includes(r.id)))
    setSelectedIds(new Set())
    showToast(`${ids.length}건 삭제되었습니다.`)
  }

  /* ── 추가/수정 ── */
  const handleAdd = () => {
    setEditTarget({
      id: null, vendorCode: '', vendorName: '',
      scopeType: 'ALL', catCode: '', catNm: '', largeCode: '', largeNm: '', midCode: '', midNm: '',
      mdManId: '', mdManNm: '', asManId: '', asManNm: '',
      mappingType: 'VENDOR_DEFAULT',
    })
    setEditPanel(true)
  }

  const handleEdit = (row) => {
    setEditTarget({ ...row, catCode: row.catCode ?? '', largeCode: row.largeCode ?? '', midCode: row.midCode ?? '' })
    setEditPanel(true)
  }

  const handleSave = () => {
    const t = editTarget
    if (!t.vendorCode && t.mappingType !== 'CATEGORY_DEFAULT') {
      showToast('업체를 선택해 주세요.', 'error'); return
    }
    if (!t.mdManId) { showToast('담당MD를 선택해 주세요.', 'error'); return }
    if (t.scopeType !== 'ALL' && !t.catCode) { showToast('분류를 선택해 주세요.', 'error'); return }

    const now = new Date().toISOString().slice(0, 10)
    if (t.id) {
      setData(prev => prev.map(r => r.id === t.id ? { ...t, modifyDate: now } : r))
      showToast('수정되었습니다.')
    } else {
      const newId = Math.max(...data.map(r => r.id)) + 1
      const newRow = {
        ...t, id: newId, modifyDate: now,
        catCode: t.catCode ? Number(t.catCode) : null,
        largeCode: t.largeCode ? Number(t.largeCode) : null,
        midCode: t.midCode ? Number(t.midCode) : null,
        mappingType: t.vendorCode
          ? (t.scopeType === 'ALL' ? 'VENDOR_DEFAULT' : 'VENDOR_EXCEPTION')
          : 'CATEGORY_DEFAULT',
      }
      setData(prev => [...prev, newRow])
      showToast('저장되었습니다.')
    }
    setEditPanel(false)
  }

  /* ── 그룹 내 페이지 행 식별 ── */
  const pagedGroups = useMemo(() => {
    const groups = new Map()
    pagedRows.forEach(row => {
      const key = row.vendorCode ?? `__cat__${row.id}`
      if (!groups.has(key)) groups.set(key, [])
      groups.get(key).push(row)
    })
    return [...groups.values()]
  }, [pagedRows])

  /* ── 분류별 뷰: 페이지 내 CAT > 대분류 중첩 그룹 ── */
  const catMdPagedGroups = useMemo(() => {
    if (viewMode !== 'category') return []
    const catMap = new Map()
    pagedRows.forEach(row => {
      if (!catMap.has(row.cat)) catMap.set(row.cat, new Map())
      const lgMap = catMap.get(row.cat)
      if (!lgMap.has(row.large)) lgMap.set(row.large, [])
      lgMap.get(row.large).push(row)
    })
    return [...catMap.values()].map(lgMap => {
      const largeGroups = [...lgMap.values()].map(rows => ({ rows }))
      const catRowspan = largeGroups.reduce((s, g) => s + g.rows.length, 0)
      return { catRowspan, largeGroups }
    })
  }, [pagedRows, viewMode])

  /* ══ JSX ══════════════════════════════════════ */
  return (
    <div>
      {/* ── 검색 섹션 ── */}
      <div className="section-card">
        <div className="section-title">
          <Search size={15} style={{ color: 'var(--brand-primary)' }} />
          담당MD 조회
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          <div>
            <label className="form-label">업체</label>
            <input
              className="input-field"
              placeholder="업체명 또는 업체코드"
              value={filters.vendorSearch}
              onChange={e => setFilters(f => ({ ...f, vendorSearch: e.target.value }))}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <div>
            <label className="form-label">담당MD / AMD</label>
            <input
              className="input-field"
              placeholder="MD명"
              value={filters.mdSearch}
              onChange={e => setFilters(f => ({ ...f, mdSearch: e.target.value }))}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <div>
            <label className="form-label">CAT</label>
            <select className="input-field" value={filters.catCode}
              onChange={e => setFilters(f => ({ ...f, catCode: e.target.value, largeCode: '', midCode: '' }))}>
              <option value="">전체</option>
              {catOptions.map(o => <option key={o.code} value={o.code}>{o.code} {o.name}</option>)}
            </select>
          </div>
          <div>
            <label className="form-label">대분류</label>
            <select className="input-field" value={filters.largeCode} disabled={!filters.catCode}
              onChange={e => setFilters(f => ({ ...f, largeCode: e.target.value, midCode: '' }))}>
              <option value="">전체</option>
              {largeOptions.map(o => <option key={o.code} value={o.code}>{o.name}</option>)}
            </select>
          </div>
          <div>
            <label className="form-label">중분류</label>
            <select className="input-field" value={filters.midCode} disabled={!filters.largeCode}
              onChange={e => setFilters(f => ({ ...f, midCode: e.target.value }))}>
              <option value="">전체</option>
              {midOptions.map(o => <option key={o.code} value={o.code}>{o.name}</option>)}
            </select>
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          <button className="btn-primary" onClick={handleSearch}>
            <Search size={13} style={{ display: 'inline', marginRight: 4 }} />조회
          </button>
          <button className="btn-secondary" onClick={handleReset}>초기화</button>
        </div>
      </div>

      {/* ── 결과 섹션 ── */}
      <div className="section-card">
        {/* 액션 바 */}
        <div className="flex items-center justify-between mb-3" style={{ minHeight: 36 }}>
          <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600 }}>
            {applied !== null
              ? <><span style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>{totalCount}</span>건</>
              : <span style={{ color: 'var(--text-muted)' }}>조회 조건을 입력 후 [조회]를 눌러주세요.</span>
            }
            {selectedCount > 0 && (
              <span style={{ color: 'var(--text-muted)', marginLeft: 8 }}>
                ({selectedCount}건 선택됨)
              </span>
            )}
          </span>
          <div className="flex items-center gap-3">
            {/* 보기 모드 토글 */}
            <div style={{ display: 'flex', border: '1px solid var(--gray-200)', borderRadius: 6, overflow: 'hidden' }}>
              {[['vendor', '업체별'], ['category', '분류별']].map(([mode, label]) => (
                <button key={mode}
                  onClick={() => { setViewMode(mode); setPage(1); setSelectedIds(new Set()); setSelectedCatKeys(new Set()) }}
                  style={{
                    padding: '4px 14px', fontSize: 12, fontWeight: viewMode === mode ? 700 : 400,
                    background: viewMode === mode ? 'var(--brand-primary)' : 'white',
                    color: viewMode === mode ? 'white' : 'var(--text-secondary)',
                    border: 'none', cursor: 'pointer', transition: 'all .15s',
                  }}
                >{label}</button>
              ))}
            </div>
            {viewMode === 'vendor' ? (
              <>
                <button className="btn-outline btn-sm" onClick={handleAdd}>
                  <Plus size={13} style={{ display: 'inline', marginRight: 3 }} />추가
                </button>
                <button className="btn-secondary btn-sm" disabled={selectedCount === 0}
                  onClick={() => { setBulkForm({ mdManId: '', mdManNm: '', asManId: '', asManNm: '' }); setBulkModal(true) }}>
                  선택 {selectedCount > 0 ? selectedCount : ''}건 MD 변경
                </button>
                <button className="btn-danger btn-sm" disabled={selectedCount === 0} onClick={handleBulkDelete}>
                  선택 삭제
                </button>
              </>
            ) : (
              <button className="btn-secondary btn-sm" disabled={selectedCatCount === 0}
                onClick={() => { setBulkForm({ mdManId: '', mdManNm: '', asManId: '', asManNm: '' }); setBulkModal(true) }}>
                선택 {selectedCatCount > 0 ? selectedCatCount : ''}건 MD 변경
              </button>
            )}
          </div>
        </div>

        {/* 테이블 */}
        <div className="table-wrapper" style={{ maxHeight: 520 }}>
          <table className="data-table">
            <thead>
              {viewMode === 'vendor' ? (
                <tr>
                  <th className="center" style={{ width: 36 }}>
                    <input type="checkbox" className="cb" checked={isAllPageSelected}
                      onChange={toggleAll} disabled={pagedRows.length === 0} />
                  </th>
                  <th style={{ width: 160 }}>업체</th>
                  <th style={{ width: 100 }}>CAT</th>
                  <th style={{ width: 130 }}>대분류</th>
                  <th style={{ width: 130 }}>중분류</th>
                  <th style={{ width: 110 }}>담당 MD</th>
                  <th style={{ width: 110 }}>AMD</th>
                  <th className="center" style={{ width: 90 }}>수정일</th>
                  <th className="center" style={{ width: 72 }}></th>
                </tr>
              ) : (
                <tr>
                  <th className="center" style={{ width: 36 }}>
                    <input type="checkbox" className="cb" checked={isAllCatPageSelected}
                      onChange={toggleAllCat} disabled={pagedRows.length === 0} />
                  </th>
                  <th style={{ width: 120 }}>CAT</th>
                  <th style={{ width: 150 }}>대분류</th>
                  <th style={{ width: 150 }}>중분류</th>
                  <th style={{ width: 110 }}>담당 MD</th>
                  <th style={{ width: 110 }}>AMD</th>
                  <th className="center" style={{ width: 90 }}>수정일</th>
                </tr>
              )}
            </thead>
            <tbody>
              {pagedRows.length === 0 ? (
                <tr>
                  <td colSpan={viewMode === 'vendor' ? 9 : 7}>
                    <div className="empty-state">
                      <div className="empty-state-icon">🔍</div>
                      <p>{applied === null ? '검색 조건을 입력하고 조회하세요.' : '조회 결과가 없습니다.'}</p>
                    </div>
                  </td>
                </tr>
              ) : viewMode === 'vendor' ? (
                pagedGroups.map((groupRows, gi) =>
                  groupRows.map((row, ri) => {
                    const isFirst = ri === 0
                    const isSelected = selectedIds.has(row.id)
                    const sep = gi > 0 && isFirst ? { borderTop: '2px solid var(--gray-200)' } : {}
                    const mcs = { // merged cell style
                      verticalAlign: 'middle', textAlign: 'center',
                      background: 'var(--gray-50)',
                      borderRight: '2px solid var(--gray-200)',
                      borderTop: gi > 0 ? '2px solid var(--gray-200)' : undefined,
                      padding: '8px 12px',
                    }

                    return (
                      <tr key={row.id} className={isSelected ? 'selected' : ''}
                        onClick={() => toggleSelect(row.id)} style={{ cursor: 'pointer' }}>
                        <td className="center" style={sep} onClick={e => e.stopPropagation()}>
                          <input type="checkbox" className="cb" checked={isSelected} onChange={() => toggleSelect(row.id)} />
                        </td>
                        {isFirst && (
                          <td rowSpan={groupRows.length} style={{ ...mcs, cursor: groupRows.length > 1 ? 'pointer' : 'default' }}
                            onClick={e => { e.stopPropagation(); toggleVendorGroup(groupRows) }}>
                            {row.vendorCode ? (
                              <>
                                <div className="vendor-cell" style={{ textAlign: 'center' }}>{row.vendorName}</div>
                                <div className="vendor-code">{row.vendorCode}</div>
                              </>
                            ) : (
                              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>분류기본값</span>
                            )}
                          </td>
                        )}
                        <td style={{ fontSize: 12, ...sep }}>
                          {row.catNm
                            ? row.catNm
                            : <span style={{ color: '#16a34a', fontWeight: 600 }}>전체</span>
                          }
                        </td>
                        <td style={{ fontSize: 12, ...sep }}>
                          {row.largeNm || <span style={{ color: 'var(--text-muted)' }}>-</span>}
                        </td>
                        <td style={{ fontSize: 12, ...sep }}>
                          {row.midNm || <span style={{ color: 'var(--text-muted)' }}>-</span>}
                        </td>
                        <td style={sep}>
                          <div style={{ fontWeight: 600, fontSize: 13 }}>{row.mdManNm}</div>
                          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{row.mdManId}</div>
                        </td>
                        <td style={sep}>
                          {row.asManNm
                            ? <>
                                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{row.asManNm}</div>
                                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{row.asManId}</div>
                              </>
                            : <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>-</span>
                          }
                        </td>
                        <td className="center" style={{ fontSize: 12, color: 'var(--text-muted)', ...sep }}>{row.modifyDate}</td>
                        <td className="center" style={sep} onClick={e => e.stopPropagation()}>
                          <div className="flex items-center justify-center gap-1">
                            <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '3px 5px', borderRadius: 4, color: 'var(--text-muted)' }}
                              onMouseEnter={e => { e.currentTarget.style.background = 'var(--brand-primary-tint)'; e.currentTarget.style.color = 'var(--brand-primary)' }}
                              onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--text-muted)' }}
                              onClick={() => handleEdit(row)} title="수정"><Pencil size={13} /></button>
                            <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '3px 5px', borderRadius: 4, color: 'var(--text-muted)' }}
                              onMouseEnter={e => { e.currentTarget.style.background = '#fee2e2'; e.currentTarget.style.color = '#dc2626' }}
                              onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--text-muted)' }}
                              onClick={() => handleDelete(row.id)} title="삭제"><Trash2 size={13} /></button>
                          </div>
                        </td>
                      </tr>
                    )
                  })
                )
              ) : (
                // 분류별 뷰: CAT(rowspan) > 대분류(rowspan) > 중분류 per row
                catMdPagedGroups.map((catGroup, cgi) =>
                  catGroup.largeGroups.map((lgGroup, lgi) =>
                    lgGroup.rows.map((row, ri) => {
                      const isCatFirst  = lgi === 0 && ri === 0
                      const isLgFirst   = ri === 0
                      const catSep = cgi > 0 && isCatFirst  ? { borderTop: '2px solid var(--gray-300)' } : {}
                      const lgSep  = lgi > 0 && isLgFirst   ? { borderTop: '1px solid var(--gray-200)' } : {}
                      const rowSep = isCatFirst ? catSep : isLgFirst ? lgSep : {}
                      const catMcs = {
                        verticalAlign: 'middle', textAlign: 'center', fontWeight: 700, fontSize: 13,
                        background: 'var(--gray-50)',
                        borderRight: '1px solid var(--gray-200)',
                        borderTop: cgi > 0 ? '2px solid var(--gray-300)' : undefined,
                        padding: '8px 12px',
                      }
                      const lgMcs = {
                        verticalAlign: 'middle', textAlign: 'center', fontWeight: 600, fontSize: 12,
                        background: 'var(--gray-50)',
                        borderRight: '1px solid var(--gray-200)',
                        borderTop: lgi > 0 ? '1px solid var(--gray-200)' : cgi > 0 && lgi === 0 ? '2px solid var(--gray-300)' : undefined,
                        padding: '8px 12px',
                      }

                      const isSelCat = selectedCatKeys.has(row.key)
                      return (
                        <tr key={row.key} className={isSelCat ? 'selected' : ''}
                          onClick={() => toggleCatKey(row.key)} style={{ cursor: 'pointer' }}>
                          <td className="center" style={rowSep} onClick={e => e.stopPropagation()}>
                            <input type="checkbox" className="cb" checked={isSelCat} onChange={() => toggleCatKey(row.key)} />
                          </td>
                          {isCatFirst && (
                            <td rowSpan={catGroup.catRowspan} style={catMcs}>{row.catNm}</td>
                          )}
                          {isLgFirst && (
                            <td rowSpan={lgGroup.rows.length} style={lgMcs}>{row.largeNm}</td>
                          )}
                          <td style={{ fontSize: 12, ...rowSep }}>{row.midNm}</td>
                          <td style={rowSep}>
                            {row.mdManNm
                              ? <>
                                  <div style={{ fontWeight: 600, fontSize: 13 }}>{row.mdManNm}</div>
                                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{row.mdManId}</div>
                                </>
                              : <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>미지정</span>
                            }
                          </td>
                          <td style={rowSep}>
                            {row.asManNm
                              ? <>
                                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{row.asManNm}</div>
                                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{row.asManId}</div>
                                </>
                              : <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>-</span>
                            }
                          </td>
                          <td className="center" style={{ fontSize: 12, color: 'var(--text-muted)', ...rowSep }}>
                            {row.modifyDate || '-'}
                          </td>
                        </tr>
                      )
                    })
                  )
                )
              )}
            </tbody>
          </table>
        </div>

        {/* 페이지네이션 */}
        {totalPages > 1 && (
          <div className="pagination">
            <button className="page-btn" disabled={page === 1} onClick={() => setPage(p => p - 1)}>
              <ChevronLeft size={14} />
            </button>
            {Array.from({ length: Math.min(totalPages, 10) }, (_, i) => {
              const p = i + 1
              return (
                <button key={p} className={`page-btn ${page === p ? 'active' : ''}`} onClick={() => setPage(p)}>
                  {p}
                </button>
              )
            })}
            <button className="page-btn" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>
              <ChevronRight size={14} />
            </button>
          </div>
        )}
      </div>

      {/* ══ 일괄 변경 모달 ══════════════════════════ */}
      <div className={`modal-overlay ${bulkModal ? 'active' : ''}`} onClick={() => setBulkModal(false)}>
        <div className="modal-box" onClick={e => e.stopPropagation()}>
          <div className="modal-title">
            담당MD 일괄 변경
          </div>

          <div className="info-box mb-4">
            선택된 <strong>{selectedCount}건</strong>의 담당MD를 일괄 변경합니다.
            AMD를 비워두면 AMD는 변경되지 않습니다.
          </div>

          <div className="form-group">
            <label className="form-label required">담당 MD</label>
            <AutoComplete
              value={bulkForm.mdManNm}
              onChange={v => setBulkForm(f => ({ ...f, mdManNm: v, mdManId: '' }))}
              onSelect={item => setBulkForm(f => ({ ...f, mdManId: item.mdId, mdManNm: item.mdName }))}
              placeholder="MD명으로 검색"
              items={MOCK_MDS}
              labelKey="mdName"
              codeKey="mdId"
            />
          </div>

          <div className="form-group">
            <label className="form-label">AMD (선택)</label>
            <AutoComplete
              value={bulkForm.asManNm}
              onChange={v => setBulkForm(f => ({ ...f, asManNm: v, asManId: '' }))}
              onSelect={item => setBulkForm(f => ({ ...f, asManId: item.mdId, asManNm: item.mdName }))}
              placeholder="AMD명으로 검색 (선택사항)"
              items={MOCK_MDS}
              labelKey="mdName"
              codeKey="mdId"
            />
          </div>

          <div className="modal-footer">
            <button className="btn-secondary" onClick={() => setBulkModal(false)}>취소</button>
            <button className="btn-primary" onClick={viewMode === 'vendor' ? handleBulkChange : handleCatBulkChange}>변경 저장</button>
          </div>
        </div>
      </div>

      {/* ══ 추가/수정 슬라이드 패널 ══════════════════ */}
      <div className={`panel-backdrop ${editPanel ? 'active' : ''}`} onClick={() => setEditPanel(false)} />
      <div className={`slide-panel ${editPanel ? 'active' : ''}`}>
        <div className="slide-panel-header" style={{ borderBottom: '2px solid var(--brand-primary)', paddingBottom: 14 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{
                display: 'inline-block', width: 4, height: 20, borderRadius: 2,
                background: 'var(--brand-primary)', flexShrink: 0,
              }} />
              <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.3px' }}>
                {editTarget?.id ? '담당MD 수정' : '담당MD 추가'}
              </span>
            </div>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4, paddingLeft: 12 }}>
              {editTarget?.id ? '기존 담당MD 매핑 정보를 수정합니다.' : '새 담당MD 매핑을 등록합니다.'}
            </p>
          </div>
          <button onClick={() => setEditPanel(false)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 4, alignSelf: 'flex-start' }}>
            <X size={18} />
          </button>
        </div>

        {editTarget && (
          <div className="slide-panel-body">

            {/* ── 섹션: 대상 정보 ── */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--brand-primary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>대상 정보</span>
              <div style={{ flex: 1, height: 1, background: 'var(--gray-200)' }} />
            </div>

            {/* 업체 */}
            <div className="form-group">
              <label className="form-label required">업체</label>
              <AutoComplete
                value={editTarget.vendorName}
                onChange={v => setEditTarget(t => ({ ...t, vendorName: v, vendorCode: '' }))}
                onSelect={item => setEditTarget(t => ({ ...t, vendorCode: item.vendorCode, vendorName: item.vendorName }))}
                placeholder="업체명 또는 코드로 검색"
                items={MOCK_VENDORS}
                labelKey="vendorName"
                codeKey="vendorCode"
              />
            </div>

            {/* 적용 범위 */}
            <div className="form-group">
              <label className="form-label required">적용 범위</label>
              <div style={{ display: 'flex', gap: 12, marginBottom: 10, flexWrap: 'wrap' }}>
                {['ALL', 'CAT', 'LARGE', 'MID'].map(st => (
                  <label key={st} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, cursor: 'pointer' }}>
                    <input type="radio" name="scopeType" value={st}
                      checked={editTarget.scopeType === st}
                      onChange={() => setEditTarget(t => ({
                        ...t, scopeType: st,
                        catCode: '', catNm: '', largeCode: '', largeNm: '', midCode: '', midNm: '',
                      }))}
                    />
                    {{ ALL: '업체 전체', CAT: 'CAT', LARGE: '대분류', MID: '중분류' }[st]}
                  </label>
                ))}
              </div>

              {editTarget.scopeType !== 'ALL' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div>
                    <label className="form-label">CAT</label>
                    <select className="input-field" value={editTarget.catCode}
                      onChange={e => {
                        const code = e.target.value
                        const name = catOptions.find(o => String(o.code) === code)?.name || ''
                        setEditTarget(t => ({ ...t, catCode: code, catNm: name, largeCode: '', largeNm: '', midCode: '', midNm: '' }))
                      }}>
                      <option value="">선택</option>
                      {eCatOpts.map(o => <option key={o.code} value={o.code}>{o.code} {o.name}</option>)}
                    </select>
                  </div>
                  {['LARGE', 'MID'].includes(editTarget.scopeType) && (
                    <div>
                      <label className="form-label">대분류</label>
                      <select className="input-field" value={editTarget.largeCode} disabled={!editTarget.catCode}
                        onChange={e => {
                          const code = e.target.value
                          const name = eLargeOpts.find(o => String(o.code) === code)?.name || ''
                          setEditTarget(t => ({ ...t, largeCode: code, largeNm: name, midCode: '', midNm: '' }))
                        }}>
                        <option value="">선택</option>
                        {eLargeOpts.map(o => <option key={o.code} value={o.code}>{o.name}</option>)}
                      </select>
                    </div>
                  )}
                  {editTarget.scopeType === 'MID' && (
                    <div>
                      <label className="form-label">중분류</label>
                      <select className="input-field" value={editTarget.midCode} disabled={!editTarget.largeCode}
                        onChange={e => {
                          const code = e.target.value
                          const name = eMidOpts.find(o => String(o.code) === code)?.name || ''
                          setEditTarget(t => ({ ...t, midCode: code, midNm: name }))
                        }}>
                        <option value="">선택</option>
                        {eMidOpts.map(o => <option key={o.code} value={o.code}>{o.name}</option>)}
                      </select>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* ── 섹션: 담당자 설정 ── */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '20px 0 12px' }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--brand-primary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>담당자 설정</span>
              <div style={{ flex: 1, height: 1, background: 'var(--gray-200)' }} />
            </div>

            {/* 담당 MD */}
            <div className="form-group">
              <label className="form-label required">담당 MD</label>
              <AutoComplete
                value={editTarget.mdManNm}
                onChange={v => setEditTarget(t => ({ ...t, mdManNm: v, mdManId: '' }))}
                onSelect={item => setEditTarget(t => ({ ...t, mdManId: item.mdId, mdManNm: item.mdName }))}
                placeholder="MD명으로 검색"
                items={MOCK_MDS}
                labelKey="mdName"
                codeKey="mdId"
              />
            </div>

            {/* AMD */}
            <div className="form-group">
              <label className="form-label">AMD (지원MD)</label>
              <AutoComplete
                value={editTarget.asManNm || ''}
                onChange={v => setEditTarget(t => ({ ...t, asManNm: v, asManId: '' }))}
                onSelect={item => setEditTarget(t => ({ ...t, asManId: item.mdId, asManNm: item.mdName }))}
                placeholder="AMD명으로 검색 (선택사항)"
                items={MOCK_MDS}
                labelKey="mdName"
                codeKey="mdId"
              />
            </div>
          </div>
        )}

        <div className="slide-panel-footer">
          <button className="btn-secondary" onClick={() => setEditPanel(false)}>취소</button>
          <button className="btn-primary" onClick={handleSave}>저장</button>
        </div>
      </div>

      {/* ── 토스트 ── */}
      <Toast toast={toast} />
    </div>
  )
}
