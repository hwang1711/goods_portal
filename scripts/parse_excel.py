"""
20260325_온라인상품팀 담당MD 매핑.xlsx 파싱 스크립트

처리 시트:
  [1] 참고_중분류별 담당MD  → categoryMaster.json, defaultMdMapping.json
  [4~14] 10_패션 ~ 80_무형서비스 → vendorMaster.json, mdMappings.json (Supabase 업로드용)
  [2] 이관후, [3] 이관전 → 제외

실행: python scripts/parse_excel.py
의존성: pip install pywin32
"""

import sys
import json
import time
import win32com.client as win32

EXCEL_PATH = r"d:\workspace\goods portal\src\data\20260325_온라인상품팀 담당MD 매핑.xlsx"
OUT_CATEGORY   = r"d:\workspace\goods portal\public\data\categoryMaster.json"
OUT_DEFAULT_MD = r"d:\workspace\goods portal\public\data\defaultMdMapping.json"
OUT_VENDOR     = r"d:\workspace\goods portal\public\data\vendorMaster.json"
OUT_MAPPINGS   = r"d:\workspace\goods portal\src\data\mdMappings.json"

# 파싱할 CAT 시트 인덱스 (1-based), 이관후(2)/이관전(3) 제외
CAT_SHEET_INDICES = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]


def safe_str(val):
    """값을 문자열로 변환 - float 정수는 앞의 0 보존 위해 int→str 처리"""
    if val is None:
        return ""
    if isinstance(val, float):
        if val == int(val):
            return str(int(val))
        return str(val)
    return str(val).strip()


def parse_category_sheet(ws):
    """
    참고_중분류별 담당MD 시트 파싱
    - 1행: 설명 텍스트 (skip)
    - 2행: 헤더 (B~L열): CAT, CAT명, 대분류, 대분류명, 중분류, 중분류명, MD CAT, 담당MD, 담당MD명, AS MD, AS MD명
    - A열: 분류코드 (예: "101010")
    - 3행~: 데이터 (536개)
    """
    print("\n[1/3] 참고_중분류별 담당MD 시트 파싱...")
    total = ws.UsedRange.Rows.Count

    categories = []
    default_md = {}

    for r in range(3, total + 1):
        cat        = safe_str(ws.Cells(r, 2).Value)   # B열
        cat_name   = safe_str(ws.Cells(r, 3).Value)
        major_code = safe_str(ws.Cells(r, 4).Value)
        major_name = safe_str(ws.Cells(r, 5).Value)
        minor_code = safe_str(ws.Cells(r, 6).Value)
        minor_name = safe_str(ws.Cells(r, 7).Value)
        md_cat     = safe_str(ws.Cells(r, 8).Value)
        md_id      = safe_str(ws.Cells(r, 9).Value)   # 담당MD ID (앞 0 보존)
        md_name    = safe_str(ws.Cells(r, 10).Value)
        as_md_id   = safe_str(ws.Cells(r, 11).Value)  # AS MD ID (앞 0 보존)
        as_md_name = safe_str(ws.Cells(r, 12).Value)

        if not cat:
            continue

        categories.append({
            "cat": cat,
            "catName": cat_name,
            "majorCode": major_code,
            "majorName": major_name,
            "minorCode": minor_code,
            "minorName": minor_name,
        })

        # minorCode 기준 기본 MD 매핑
        key = f"{cat}_{major_code}_{minor_code}"
        default_md[key] = {
            "mdCat": md_cat,
            "mdId": md_id,
            "mdName": md_name,
            "asMdId": as_md_id,
            "asMdName": as_md_name,
        }

    print(f"  완료: {len(categories)}개 중분류")
    return categories, default_md


def parse_cat_sheet(ws, sheet_name):
    """
    CAT별 시트 파싱 (10_패션 ~ 80_무형서비스)
    공통 15열: CAT, CAT명, 대분류, 대분류명, 중분류, 중분류명, 업체코드, 업체명,
               MD CAT, 담당MD, 담당MD명, AS MD, AS MD명, 구분, 주문이력존재상품수
    10_패션/15_패션잡화만 추가 4열(P~S): 변경MD 컬럼 (무시하고 빈값으로 처리)
    """
    total = ws.UsedRange.Rows.Count
    mappings = []
    vendors = {}

    for r in range(2, total + 1):
        if r % 10000 == 0:
            print(f"    {r:,}/{total:,}행...", end="\r")

        cat          = safe_str(ws.Cells(r, 1).Value)
        cat_name     = safe_str(ws.Cells(r, 2).Value)
        major_code   = safe_str(ws.Cells(r, 3).Value)
        major_name   = safe_str(ws.Cells(r, 4).Value)
        minor_code   = safe_str(ws.Cells(r, 5).Value)
        minor_name   = safe_str(ws.Cells(r, 6).Value)
        vendor_code  = safe_str(ws.Cells(r, 7).Value)
        vendor_name  = safe_str(ws.Cells(r, 8).Value)
        md_cat       = safe_str(ws.Cells(r, 9).Value)
        cur_md_id    = safe_str(ws.Cells(r, 10).Value)  # 기존 담당MD ID
        cur_md_name  = safe_str(ws.Cells(r, 11).Value)
        cur_as_md_id = safe_str(ws.Cells(r, 12).Value)  # 기존 AS MD ID
        cur_as_md_name = safe_str(ws.Cells(r, 13).Value)
        gubun        = safe_str(ws.Cells(r, 14).Value)
        order_count_val = ws.Cells(r, 15).Value
        order_count  = int(float(order_count_val)) if order_count_val else 0

        if not vendor_code or not cat:
            continue

        mappings.append({
            "cat": cat,
            "catName": cat_name,
            "majorCode": major_code,
            "majorName": major_name,
            "minorCode": minor_code,
            "minorName": minor_name,
            "vendorCode": vendor_code,
            "vendorName": vendor_name,
            "mdCat": md_cat,
            "curMdId": cur_md_id,
            "curMdName": cur_md_name,
            "curAsMdId": cur_as_md_id,
            "curAsMdName": cur_as_md_name,
            "gubun": gubun,
            "orderCount": order_count,
        })

        # 업체 마스터 집계
        if vendor_code not in vendors:
            vendors[vendor_code] = {
                "vendorCode": vendor_code,
                "vendorName": vendor_name,
                "cats": set(),
                "orderCount": 0,
            }
        vendors[vendor_code]["cats"].add(cat)
        vendors[vendor_code]["orderCount"] = max(
            vendors[vendor_code]["orderCount"], order_count
        )

    print(f"    {sheet_name}: {len(mappings):,}행, {len(vendors):,}개 업체")
    return mappings, vendors


def main():
    print("=" * 60)
    print("온라인상품팀 담당MD 매핑 - 엑셀 파싱 스크립트")
    print("=" * 60)

    print("\nExcel 파일 열기...")
    excel = win32.Dispatch("Excel.Application")
    excel.Visible = False
    excel.DisplayAlerts = False

    try:
        wb = excel.Workbooks.Open(EXCEL_PATH)

        # 1. 참고_중분류별 담당MD 파싱
        categories, default_md = parse_category_sheet(wb.Sheets(1))

        # 2. CAT별 시트 파싱
        print("\n[2/3] CAT별 시트 파싱...")
        all_mappings = []
        all_vendors = {}

        for idx in CAT_SHEET_INDICES:
            ws = wb.Sheets(idx)
            sheet_name = ws.Name
            print(f"  {sheet_name} ({ws.UsedRange.Rows.Count - 1:,}행)...")
            mappings, vendors = parse_cat_sheet(ws, sheet_name)
            all_mappings.extend(mappings)
            for vc, vdata in vendors.items():
                if vc not in all_vendors:
                    all_vendors[vc] = vdata
                else:
                    all_vendors[vc]["cats"].update(vdata["cats"])
                    all_vendors[vc]["orderCount"] = max(
                        all_vendors[vc]["orderCount"], vdata["orderCount"]
                    )

        wb.Close(False)
    finally:
        excel.Quit()

    # 3. 업체 마스터 정리 (주문이력수 내림차순)
    vendor_list = []
    for v in all_vendors.values():
        vendor_list.append({
            "vendorCode": v["vendorCode"],
            "vendorName": v["vendorName"],
            "cats": sorted(list(v["cats"])),
            "orderCount": v["orderCount"],
        })
    vendor_list.sort(key=lambda x: x["orderCount"], reverse=True)

    print(f"\n[3/3] JSON 저장...")
    print(f"  업체 수: {len(vendor_list):,}")
    print(f"  매핑 행 수: {len(all_mappings):,}")

    with open(OUT_CATEGORY, "w", encoding="utf-8") as f:
        json.dump(categories, f, ensure_ascii=False, indent=2)
    print(f"  저장: {OUT_CATEGORY}")

    with open(OUT_DEFAULT_MD, "w", encoding="utf-8") as f:
        json.dump(default_md, f, ensure_ascii=False, indent=2)
    print(f"  저장: {OUT_DEFAULT_MD}")

    with open(OUT_VENDOR, "w", encoding="utf-8") as f:
        json.dump(vendor_list, f, ensure_ascii=False, indent=2)
    print(f"  저장: {OUT_VENDOR}")

    with open(OUT_MAPPINGS, "w", encoding="utf-8") as f:
        json.dump(all_mappings, f, ensure_ascii=False)
    print(f"  저장: {OUT_MAPPINGS}")

    print("\n========================================")
    print("파싱 완료!")
    print(f"  중분류:    {len(categories):,}개")
    print(f"  업체:      {len(vendor_list):,}개")
    print(f"  매핑 행:   {len(all_mappings):,}건")
    print("\n다음 단계:")
    print("  1. Supabase 프로젝트 생성 후 URL/anon key 메모")
    print("  2. scripts/setup_supabase.sql 로 테이블 생성")
    print("  3. python scripts/upload_to_supabase.py 로 데이터 업로드")
    print("========================================")


if __name__ == "__main__":
    main()
