# 신세계라이브쇼핑 내부 업무 툴 — 통합 디자인 가이드라인

> 신세계라이브쇼핑 내부 업무용 프로토타입 전반에 적용되는 UI/UX 공통 기준입니다.
> CSS 변수 기반 토큰 시스템을 채택하며, 단일 HTML 파일 또는 프레임워크(React/Vue) 프로젝트 모두에 적용합니다.

---

## 1. 기술 스택

| 역할 | 라이브러리 | 버전 | 로드 방식 |
|------|------------|------|-----------|
| CSS 유틸리티 | **Tailwind CSS** | latest CDN | `<script src="https://cdn.tailwindcss.com">` |
| 디자인 토큰 | **CSS Custom Properties** | — | `:root` 블록 또는 별도 `tokens.css` |
| 차트 | **Chart.js** | 4.4.0 | `<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js">` |
| 아이콘 | **Font Awesome** | 6.5.1 | `<link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">` |
| 컴포넌트 | **Custom CSS** | — | `<style>` 인라인 또는 별도 `.css` 파일 |

**사용 패턴:** CSS 변수로 색상·그림자·그라디언트 토큰을 정의하고, Tailwind 유틸리티로 레이아웃·간격을, 커스텀 CSS로 컴포넌트를 작성합니다.

---

## 2. 디자인 토큰 (CSS Custom Properties)

모든 색상·그라디언트·그림자는 아래 변수를 통해 참조합니다.

```css
:root {
  /* ── 브랜드 컬러 (Brand Pink 계열) ── */
  --brand-primary:       #FF329B;   /* 주요 CTA, 섹션 강조선, 아이콘 */
  --brand-primary-hover: #e0006d;   /* 버튼 호버 */
  --brand-primary-deep:  #b30057;   /* 그라디언트 종료, 딥 강조 */
  --brand-primary-light: #FFB3DD;   /* 테두리, 스크롤바 thumb */
  --brand-primary-tint:  #FFF0F7;   /* 정보 영역 배경 */
  --brand-primary-soft:  #FFE0F2;   /* 아이콘 배경, 플레이스홀더 배경 */
  --brand-red:           #E2231A;   /* 할인율 강조, 긴급 알림 */
  --brand-navy:          #1A2332;   /* 네비게이션, 다크 요소 */

  /* ── 그레이 스케일 (Slate 계열) ── */
  --gray-50:  #f8fafc;
  --gray-100: #f1f5f9;
  --gray-200: #e2e8f0;
  --gray-300: #cbd5e1;
  --gray-400: #94a3b8;
  --gray-500: #64748b;
  --gray-600: #475569;
  --gray-700: #334155;
  --gray-800: #1e293b;
  --gray-900: #0f172a;

  /* ── 텍스트 ── */
  --text-primary:   #1e293b;   /* slate-800 */
  --text-secondary: #64748b;   /* slate-500 */
  --text-muted:     #94a3b8;   /* slate-400 */

  /* ── 그라디언트 ── */
  --brand-gradient:              linear-gradient(135deg, #FF329B 0%, #b30057 100%);
  --brand-gradient-hover:        linear-gradient(135deg, #e0006d 0%, #b30057 100%);
  --brand-gradient-button:       linear-gradient(135deg, #FF329B, #e0006d);
  --brand-gradient-button-hover: linear-gradient(135deg, #e0006d, #b30057);
  --brand-gradient-header:       linear-gradient(to right, #F8F9FA, #FFFFFF);
  --brand-gradient-file-hover:   linear-gradient(to right, #FFF0F7, #FFFFFF);
  --brand-gradient-table-header: linear-gradient(135deg, #FAFAFA 0%, #F5F5F5 100%);

  /* ── 그림자 ── */
  --premium-shadow:         0 20px 60px rgba(255, 50, 155, 0.12), 0 8px 24px rgba(0, 0, 0, 0.08);
  --button-shadow-hover:    0 8px 24px rgba(255, 50, 155, 0.3);
  --button-shadow-secondary:0 4px 12px rgba(26, 35, 50, 0.15);

  /* ── 포커스 링 ── */
  --focus-ring-color:  #FF329B;
  --focus-ring-bg:     #FFF0F7;
  --focus-ring-border: 2px solid #FF329B;
}
```

---

## 3. 색상 팔레트 참조표

### 브랜드 컬러

| 변수 | HEX | 용도 |
|------|-----|------|
| `--brand-primary` | `#FF329B` | 주요 CTA, 섹션 타이틀 강조선, 아이콘 |
| `--brand-primary-hover` | `#e0006d` | 버튼 호버 |
| `--brand-primary-deep` | `#b30057` | 그라디언트 종료 색상 |
| `--brand-primary-light` | `#FFB3DD` | 테두리, 스크롤바 thumb |
| `--brand-primary-tint` | `#FFF0F7` | 정보 영역 배경, AI 요약 박스 배경 |
| `--brand-primary-soft` | `#FFE0F2` | 아이콘 배경, 배지 배경 |
| `--brand-red` | `#E2231A` | 할인율 강조, 긴급 알림 |
| `--brand-navy` | `#1A2332` | 네비게이션, 다크 요소 |

### 시맨틱 컬러 (상태 표현)

| 상태 | 텍스트 | 배경 | 용도 |
|------|--------|------|------|
| 성공/달성 | `#16a34a` | `#dcfce7` | 목표 달성, 긍정 지표 |
| 경고/주의 | `#c2410c` | `#ffedd5` | 주의 필요 항목 |
| 위험/미달 | `#dc2626` | `#fee2e2` | 목표 미달, 오류 |
| 정보/중립 | `#1d4ed8` | `#dbeafe` | 일반 정보성 표시 |
| 비활성 | `#475569` | `#f1f5f9` | 비활성 상태, 보조 정보 |
| 프리미엄 | `#7c3aed` | `#ede9fe` | 신상품, 특이사항 강조 |

---

## 4. 타이포그래피

**폰트 패밀리:**
```css
font-family: 'Noto Sans KR', sans-serif;
/* @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;600;700&display=swap'); */
```

| 역할 | 크기 | 굵기 | 색상 |
|------|------|------|------|
| 페이지 타이틀 | 16px | 700 | `var(--text-primary)` |
| 섹션 타이틀 | 15px | 700 | `var(--text-primary)` |
| 본문 | 13px | 400 | `var(--text-primary)` |
| 레이블 | 12px | 600 | `var(--text-secondary)` |
| 보조 텍스트 | 11px | 400–600 | `var(--text-muted)` |
| KPI 수치 | 22px | 700 | 상태에 따라 |

---

## 5. 컴포넌트

### 5-1. 페이지 레이아웃

```html
<body style="background: var(--gray-100); font-family: 'Noto Sans KR', sans-serif;">
  <div class="max-w-screen-xl mx-auto px-6 py-6">
    <!-- 콘텐츠 -->
  </div>
</body>
```

### 5-2. 섹션 카드

```css
.section-card {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.08);
  padding: 24px;
  margin-bottom: 20px;
}
```

```html
<div class="section-card">
  <div class="section-title">
    <i class="fa-solid fa-chart-bar" style="color: var(--brand-primary)"></i> 섹션명
  </div>
</div>
```

### 5-3. 섹션 타이틀

```css
.section-title {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-primary);
  border-left: 4px solid var(--brand-primary);
  padding-left: 10px;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}
```

### 5-4. KPI 카드

```css
.kpi-card  { background: var(--gray-50); border: 1px solid var(--gray-200); border-radius: 10px; padding: 16px 20px; flex: 1; min-width: 140px; }
.kpi-label { font-size: 11px; color: var(--text-secondary); margin-bottom: 4px; font-weight: 600; letter-spacing: 0.3px; }
.kpi-value { font-size: 22px; font-weight: 700; color: var(--text-primary); }
.kpi-sub   { font-size: 11px; color: var(--text-muted); margin-top: 2px; }
```

```html
<div class="flex gap-3 flex-wrap">
  <div class="kpi-card">
    <div class="kpi-label">취급액</div>
    <div class="kpi-value" style="color: var(--brand-primary)">1.2억</div>
    <div class="kpi-sub">목표 대비 +12%</div>
  </div>
</div>
```

### 5-5. 배지 (Badge)

```css
.badge        { display: inline-block; padding: 2px 8px; border-radius: 20px; font-size: 11px; font-weight: 600; }
.badge-brand  { background: var(--brand-primary-soft); color: var(--brand-primary); }
.badge-purple { background: #ede9fe; color: #7c3aed; }
.badge-blue   { background: #dbeafe; color: #1d4ed8; }
.badge-green  { background: #dcfce7; color: #16a34a; }
.badge-red    { background: #fee2e2; color: #dc2626; }
.badge-orange { background: #ffedd5; color: #c2410c; }
.badge-gray   { background: var(--gray-100); color: var(--gray-600); }
```

### 5-6. 버튼 (Button)

```css
/* 주요 액션 */
.btn-primary { background: var(--brand-primary); color: #fff; border: none; border-radius: 8px; padding: 9px 20px; font-size: 13px; font-weight: 600; cursor: pointer; transition: background .2s; }
.btn-primary:hover { background: var(--brand-primary-hover); }

/* 보조 액션 */
.btn-secondary { background: var(--gray-100); color: var(--gray-600); border: 1px solid var(--gray-300); border-radius: 8px; padding: 9px 16px; font-size: 13px; font-weight: 600; cursor: pointer; }
.btn-secondary:hover { background: var(--gray-200); }

/* 아웃라인 */
.btn-outline { background: #fff; color: var(--brand-primary); border: 1.5px solid var(--brand-primary); border-radius: 8px; padding: 6px 14px; font-size: 12px; font-weight: 600; cursor: pointer; transition: all .2s; }
.btn-outline:hover { background: var(--brand-primary); color: #fff; }

/* 그라디언트 (강조 액션) */
.btn-gradient { background: var(--brand-gradient-button); color: #fff; border: none; border-radius: 8px; padding: 9px 20px; font-size: 13px; font-weight: 600; cursor: pointer; transition: background .2s; }
.btn-gradient:hover { background: var(--brand-gradient-button-hover); box-shadow: var(--button-shadow-hover); }

/* 저장 */
.btn-save  { background: #10b981; color: #fff; border: none; border-radius: 8px; padding: 10px 20px; font-size: 13px; font-weight: 600; cursor: pointer; }

/* 임시저장 */
.btn-draft { background: #f59e0b; color: #fff; border: none; border-radius: 8px; padding: 10px 16px; font-size: 13px; font-weight: 600; cursor: pointer; }

/* 메일 발송 (Outlook) */
.btn-mail  { background: #0078d4; color: #fff; border: none; border-radius: 8px; padding: 10px 22px; font-size: 13px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 8px; }

/* 관리 버튼 */
.btn-admin { background: linear-gradient(135deg, #1a237e, #283593); color: #fff; border: none; border-radius: 8px; padding: 9px 20px; font-size: 13px; font-weight: 600; cursor: pointer; }
```

### 5-7. 입력 필드

```css
.input-field { border: 1px solid var(--gray-300); border-radius: 8px; padding: 8px 12px; font-size: 13px; width: 100%; outline: none; transition: border-color .2s; }
.input-field:focus { border-color: var(--focus-ring-color); box-shadow: 0 0 0 3px rgba(255, 50, 155, 0.1); }
```

### 5-8. 정보 행 (Key-Value)

```css
.info-row   { display: flex; gap: 0; border-bottom: 1px solid var(--gray-100); padding: 8px 0; align-items: flex-start; }
.info-label { font-size: 12px; color: var(--text-secondary); font-weight: 600; min-width: 110px; }
.info-value { font-size: 13px; color: var(--text-primary); font-weight: 500; }
```

```html
<div style="background: var(--brand-primary-tint);" class="rounded-xl p-4">
  <div class="info-row">
    <div class="info-label">항목명</div>
    <div class="info-value">값</div>
  </div>
</div>
```

### 5-9. 데이터 테이블

```css
.data-table th { background: var(--brand-gradient-table-header); font-size: 12px; color: var(--text-secondary); font-weight: 600; padding: 8px 12px; text-align: center; border-bottom: 1px solid var(--gray-200); }
.data-table td { font-size: 13px; padding: 10px 12px; text-align: center; border-bottom: 1px solid var(--gray-100); vertical-align: middle; }
.data-table tr:hover td { background: var(--gray-50); }
```

```html
<!-- 고정 높이 + 내부 스크롤 테이블 -->
<div style="max-height: 320px; overflow-y: auto;" class="rounded-xl border border-gray-100">
  <table class="data-table w-full">
    <thead style="position: sticky; top: 0; z-index: 1;">
      <tr><th>컬럼1</th><th>컬럼2</th></tr>
    </thead>
    <tbody>
      <tr><td>값1</td><td>값2</td></tr>
    </tbody>
  </table>
</div>
```

### 5-10. 모달/다이얼로그

```css
.modal-overlay        { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.45); z-index: 1000; align-items: center; justify-content: center; }
.modal-overlay.active { display: flex; }
.modal-box            { background: #fff; border-radius: 16px; padding: 28px; width: 440px; max-width: 95vw; box-shadow: var(--premium-shadow); }
```

### 5-11. 스마트 메모 모달 (다크 테마)

다크 테마가 필요한 전문 입력 모달(메모·코드 등)에 사용합니다.

```css
.memo-modal-box {
  background: #1e1e2e;
  border: 1px solid #3d3d5c;
  border-radius: 16px;
  padding: 28px;
  color: #e0e0e0;
}
.memo-modal-box input,
.memo-modal-box textarea {
  background: #2a2a3e;
  border: 1px solid #3d3d5c;
  color: #e0e0e0;
  border-radius: 8px;
  padding: 8px 12px;
}
.memo-modal-box input:focus,
.memo-modal-box textarea:focus {
  border-color: var(--brand-primary);
  outline: none;
}
```

### 5-12. 프로그레스 바

```css
.progress-bar-bg { background: var(--gray-200); border-radius: 99px; height: 8px; width: 100%; }
.progress-bar    { background: var(--brand-primary); height: 8px; border-radius: 99px; transition: width .4s; }
```

### 5-13. 토스트 알림

```css
.toast      { position: fixed; bottom: 28px; right: 28px; background: var(--text-primary); color: #fff; padding: 12px 22px; border-radius: 10px; font-size: 13px; font-weight: 600; z-index: 9999; opacity: 0; transform: translateY(10px); transition: all .3s; pointer-events: none; }
.toast.show { opacity: 1; transform: translateY(0); }
```

```js
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}
```

### 5-14. 콘텐츠 하이라이트 박스 (AI 요약 등)

파란색 계열(`bg-blue-50` 등)은 사용하지 않고 브랜드 핑크 계열로 통일합니다.

```css
.ai-summary-box {
  background: linear-gradient(135deg, var(--brand-primary-tint) 0%, var(--gray-50) 100%);
  border: 1px solid var(--brand-primary-light);
  border-radius: 10px;
  padding: 18px 20px;
  font-size: 13px;
  color: var(--gray-700);
  line-height: 1.8;
}
```

```html
<!-- 모달·카드 내부 인라인 강조 박스 -->
<div style="background: var(--brand-primary-tint);" class="rounded-lg p-3">
  <div style="color: var(--brand-primary);" class="text-xs font-semibold mb-1">
    <i class="fa-solid fa-circle-info mr-1"></i>항목 제목
  </div>
  <div class="text-sm" style="color: var(--gray-700)">내용</div>
</div>
```

### 5-15. Chart.js 색상 패턴

```js
const CHART_COLORS = {
  primary:   'var(--brand-primary)',  // #FF329B — 주요 라인
  secondary: '#3b82f6',               // 보조 라인
  success:   '#10b981',               // 긍정 지표
  danger:    '#ef4444',               // 부정 지표
  muted:     '#8b5cf6',               // 3차 지표
};

// 연령대 누적 바 — 브랜드 핑크 그라데이션
const ageColors = ['#FFB3DD', '#FF78BE', '#FF329B', '#D4006B', '#A80054'];
```

```css
.chart-container { position: relative; height: 280px; }
```

### 5-16. AI 하이라이트 칩 (highlight-chip)

AI가 추출한 주요 포인트를 시간 태그와 함께 표시합니다. 활성 시 브랜드 핑크로 전환됩니다.

```css
.highlight-chip { display: inline-flex; align-items: center; gap: 5px; padding: 4px 11px; border-radius: 999px; font-size: 12px; font-weight: 600; background: var(--brand-primary-tint); color: var(--brand-primary); border: 1.5px solid var(--brand-primary-light); cursor: pointer; transition: background .15s, color .15s; white-space: nowrap; }
.highlight-chip:hover,
.highlight-chip.active { background: var(--brand-primary); color: #fff; }
.chip-time { font-variant-numeric: tabular-nums; font-size: 11px; opacity: .8; }
```

```html
<div class="flex gap-2 flex-wrap mb-3">
  <button class="highlight-chip active">
    <span class="chip-time">01:50</span>컬러 다양성
  </button>
  <button class="highlight-chip">
    <span class="chip-time">04:56</span>시즌 강조
  </button>
</div>
```

### 5-17. 스크린샷 스트립

콘텐츠 하단에 이미지 썸네일을 가로 스크롤로 나열합니다.

```css
.screenshot-strip { display: flex; gap: 12px; overflow-x: auto; padding-bottom: 6px; scroll-behavior: smooth; }
.screenshot-strip::-webkit-scrollbar { height: 4px; }
.screenshot-strip::-webkit-scrollbar-thumb { background: var(--brand-primary-light); border-radius: 99px; }

.ss-card { flex: 0 0 auto; width: 200px; border-radius: 12px; border: 2px solid var(--gray-100); overflow: hidden; cursor: pointer; transition: border-color .15s, transform .15s; }
.ss-card:hover,
.ss-card.active { border-color: var(--brand-primary); transform: translateY(-2px); }
.ss-card img { width: 200px; height: 112px; object-fit: cover; display: block; }
.ss-card .ss-caption { padding: 6px 10px; background: var(--gray-50); }
.ss-card .ss-caption .ss-time  { font-size: 10px; color: var(--brand-primary); font-weight: 700; }
.ss-card .ss-caption .ss-label { font-size: 11px; color: var(--gray-700); font-weight: 600; margin-top: 1px; }
```

### 5-18. 멀티 필터 버튼 바

목록 상단에서 항목을 다중 필터링할 때 사용합니다.

```html
<div class="flex items-center gap-2 flex-wrap mb-3">
  <span class="text-xs font-semibold" style="color: var(--text-muted)">필터:</span>
  <!-- 전체 (활성) -->
  <button style="background: var(--brand-primary); border-color: var(--brand-primary); color: #fff;"
    class="px-2.5 py-1 text-xs font-semibold rounded-full border transition-colors">전체</button>
  <!-- 개별 항목 (비활성) -->
  <button style="background: #fff; border-color: var(--gray-300); color: var(--gray-500);"
    class="px-2.5 py-1 text-xs font-semibold rounded-full border transition-colors">항목A</button>
</div>
```

### 5-19. 타임테이블 (시간대 × 채널 비교)

Y축: 시간대(30분 슬롯), X축: 채널(컬럼 중복 없음). 연속 프로그램은 `rowspan`으로 병합합니다.

```html
<div style="max-height: 320px; overflow-y: auto;" class="rounded-xl border border-gray-100">
  <table style="width: 100%; border-collapse: collapse; font-size: 11px;">
    <thead style="position: sticky; top: 0; z-index: 2; background: var(--gray-50);">
      <tr>
        <th style="position: sticky; left: 0; z-index: 3; background: var(--gray-50);">시간대</th>
        <th style="background: var(--brand-primary-tint); color: var(--brand-primary);">당사</th>
        <th>채널A</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="position: sticky; left: 0; z-index: 1;">07:00~07:30</td>
        <td rowspan="2" style="background: var(--brand-primary-tint);">당사 프로그램</td>
        <td rowspan="3">채널A 프로그램</td>
      </tr>
      <!-- rowspan 적용된 슬롯은 <td> 생략 -->
    </tbody>
  </table>
</div>
```

---

## 6. 레이아웃 패턴

```html
<!-- 검색/입력 폼 그리드 -->
<div class="grid grid-cols-2 md:grid-cols-5 gap-3">...</div>

<!-- 2단 분할 -->
<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">...</div>

<!-- KPI 카드 행 -->
<div class="flex gap-3 flex-wrap">...</div>

<!-- 그래프 + 사이드패널 (3:2) -->
<div class="grid grid-cols-1 xl:grid-cols-5 gap-4">
  <div class="xl:col-span-3"><!-- 그래프 --></div>
  <div class="xl:col-span-2"><!-- 패널 --></div>
</div>
```

---

## 7. 아이콘 사용 규칙 (Font Awesome)

섹션 타이틀 내 아이콘은 `color: var(--brand-primary)` 를 사용합니다.

| 용도 | 아이콘 클래스 |
|------|--------------|
| 조회/검색 | `fa-solid fa-magnifying-glass` |
| 방송편성 | `fa-solid fa-calendar-days` |
| 상품정보 | `fa-solid fa-box` |
| 실적/차트 | `fa-solid fa-chart-bar` |
| 구매층 분석 | `fa-solid fa-users` |
| 비교/타사 | `fa-solid fa-building` |
| MD리뷰 | `fa-solid fa-pen-to-square` |
| 메일발송 | `fa-solid fa-envelope` |
| TV/방송 | `fa-solid fa-tv` |
| 저장 | `fa-solid fa-floppy-disk` |
| 초기화 | `fa-solid fa-rotate-left` |
| 정보 | `fa-solid fa-circle-info` |
| 콜/전화 | `fa-solid fa-phone` |
| 라인 차트 | `fa-solid fa-chart-line` |

---

## 8. 신규 프로젝트 적용 체크리스트

```
□ Tailwind CSS CDN 추가
□ Chart.js CDN 추가 (차트 사용 시)
□ Font Awesome 6.5.1 CDN 추가
□ Google Fonts — Noto Sans KR 추가
□ :root CSS 변수 블록 복사 (토큰 전체)
□ favicon.ico 루트에 배치 + <link rel="shortcut icon"> 태그 추가
□ body 배경: var(--gray-100)
□ body 폰트: 'Noto Sans KR', sans-serif
□ 레이아웃 최대 너비: max-w-screen-xl mx-auto px-6
□ 컴포넌트 CSS 클래스 복사 (section-card, kpi-card, badge, btn-*, input-field, ...)
□ toast div + showToast() 함수 추가
□ 파란색 계열 하이라이트 박스 사용 금지 → var(--brand-primary-tint) 계열로 대체
```

---

## 9. 버전 이력

| 버전 | 날짜 | 내용 |
|------|------|------|
| 1.0 | — | 초기 작성 (Report_pgm_Review 기준) |
| 2.0 | 2026-03-18 | DESIGN_COLORS 1.md 통합 — CSS 변수 체계 도입, Noto Sans KR, 그라디언트·그림자 토큰 추가, 다크 테마 컴포넌트 추가 |
