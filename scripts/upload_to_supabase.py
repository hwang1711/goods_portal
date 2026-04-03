"""
mdMappings.json → Supabase md_mappings 테이블 업로드 스크립트

실행 전 준비:
  1. .env 파일에 SUPABASE_URL, SUPABASE_SERVICE_KEY 설정
  2. pip install supabase python-dotenv

실행: python scripts/upload_to_supabase.py
"""

import json
import os
import sys
import time
from dotenv import load_dotenv
from supabase import create_client

load_dotenv(dotenv_path=r"d:\workspace\goods portal\.env")

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_SERVICE_KEY")  # service_role key (RLS 우회)
MAPPINGS_PATH = r"d:\workspace\goods portal\src\data\mdMappings.json"

BATCH_SIZE = 1000  # Supabase 권장 배치 크기


def main():
    if not SUPABASE_URL or not SUPABASE_KEY:
        print("❌ .env 파일에 SUPABASE_URL, SUPABASE_SERVICE_KEY 를 설정하세요.")
        sys.exit(1)

    print("=" * 60)
    print("Supabase 업로드 스크립트")
    print("=" * 60)
    print(f"URL: {SUPABASE_URL}")

    supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

    print(f"\nmdMappings.json 로드 중...")
    with open(MAPPINGS_PATH, "r", encoding="utf-8") as f:
        mappings = json.load(f)
    print(f"  총 {len(mappings):,}건")

    # JSON 키 → Supabase 컬럼명 변환
    def to_row(m):
        return {
            "cat":            m.get("cat", ""),
            "cat_name":       m.get("catName", ""),
            "major_code":     m.get("majorCode", ""),
            "major_name":     m.get("majorName", ""),
            "minor_code":     m.get("minorCode", ""),
            "minor_name":     m.get("minorName", ""),
            "vendor_code":    m.get("vendorCode", ""),
            "vendor_name":    m.get("vendorName", ""),
            "md_cat":         m.get("mdCat", ""),
            "cur_md_id":      m.get("curMdId", ""),
            "cur_md_name":    m.get("curMdName", ""),
            "cur_as_md_id":   m.get("curAsMdId", ""),
            "cur_as_md_name": m.get("curAsMdName", ""),
            "gubun":          m.get("gubun", ""),
            "order_count":    m.get("orderCount", 0),
        }

    total = len(mappings)
    batches = (total + BATCH_SIZE - 1) // BATCH_SIZE
    start = time.time()
    success = 0
    errors = []

    print(f"\n업로드 시작 ({batches}개 배치, 배치당 {BATCH_SIZE}건)...")

    for i in range(batches):
        batch_data = [to_row(m) for m in mappings[i * BATCH_SIZE:(i + 1) * BATCH_SIZE]]
        try:
            supabase.table("md_mappings").insert(batch_data).execute()
            success += len(batch_data)
            elapsed = time.time() - start
            pct = (i + 1) / batches * 100
            print(f"  배치 {i+1}/{batches} ({pct:.1f}%) - {success:,}건 완료 - {elapsed:.0f}초", end="\r")
        except Exception as e:
            errors.append(f"배치 {i+1}: {e}")
            print(f"\n  ⚠️ 배치 {i+1} 오류: {e}")

    elapsed = time.time() - start
    print(f"\n\n완료: {success:,}/{total:,}건 업로드 ({elapsed:.0f}초)")
    if errors:
        print(f"오류 {len(errors)}건:")
        for err in errors:
            print(f"  - {err}")


if __name__ == "__main__":
    main()
