-- 온라인상품팀 담당MD 취합 - Supabase 테이블 생성
-- Supabase 대시보드 > SQL Editor에서 실행

-- 매핑 테이블 (업체 × 중분류 조합 전체)
CREATE TABLE IF NOT EXISTS md_mappings (
  id              BIGSERIAL PRIMARY KEY,
  cat             TEXT NOT NULL,          -- CAT 코드
  cat_name        TEXT,                   -- CAT명
  major_code      TEXT,                   -- 대분류 코드
  major_name      TEXT,                   -- 대분류명
  minor_code      TEXT,                   -- 중분류 코드
  minor_name      TEXT,                   -- 중분류명
  vendor_code     TEXT NOT NULL,          -- 업체코드 (텍스트, 앞 0 보존)
  vendor_name     TEXT,                   -- 업체명
  md_cat          TEXT,                   -- MD CAT
  cur_md_id       TEXT,                   -- 기존 담당MD ID (텍스트)
  cur_md_name     TEXT,                   -- 기존 담당MD명
  cur_as_md_id    TEXT,                   -- 기존 AS MD ID (텍스트)
  cur_as_md_name  TEXT,                   -- 기존 AS MD명
  gubun           TEXT,                   -- 구분 (신규/기존)
  order_count     INTEGER DEFAULT 0,      -- 주문이력존재상품수
  chg_md_id       TEXT,                   -- 변경 담당MD ID (사용자 입력)
  chg_md_name     TEXT,                   -- 변경 담당MD명
  chg_as_md_id    TEXT,                   -- 변경 AS MD ID (사용자 입력)
  chg_as_md_name  TEXT,                   -- 변경 AS MD명
  updated_at      TIMESTAMPTZ,            -- 마지막 수정 시각
  updated_by      TEXT                    -- 수정자
);

-- 인덱스 (조회 성능)
CREATE INDEX IF NOT EXISTS idx_md_mappings_vendor ON md_mappings (vendor_code);
CREATE INDEX IF NOT EXISTS idx_md_mappings_cat    ON md_mappings (cat);
CREATE INDEX IF NOT EXISTS idx_md_mappings_vendor_minor ON md_mappings (vendor_code, minor_code);

-- 변경MD 입력된 행만 빠르게 조회 (다운로드용)
CREATE INDEX IF NOT EXISTS idx_md_mappings_chg ON md_mappings (chg_md_id) WHERE chg_md_id IS NOT NULL AND chg_md_id != '';

-- RLS 비활성화 (내부 도구, 인증 없이 사용)
ALTER TABLE md_mappings DISABLE ROW LEVEL SECURITY;

-- 취합 완료 상태 테이블 (업체별 케이스 및 완료 여부)
CREATE TABLE IF NOT EXISTS vendor_collect_status (
  vendor_code   TEXT PRIMARY KEY,
  vendor_name   TEXT,
  collect_case  TEXT,    -- 'case1' | 'case2' | 'case3' | 'case4'
  is_done       BOOLEAN DEFAULT FALSE,
  note          TEXT,    -- 메모
  updated_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_by    TEXT
);

ALTER TABLE vendor_collect_status DISABLE ROW LEVEL SECURITY;
