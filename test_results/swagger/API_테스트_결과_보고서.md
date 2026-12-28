# Swagger UI API 자동 테스트 결과 보고서

- **테스트 일시**: 2026-12-28 15:45 ~ 15:47 (KST)
- **테스트 대상**: `http://localhost:8000/docs` (업무 말투 변환기 API — FastAPI Swagger UI)
- **테스트 도구**: Playwright MCP (`chromium`, headless, `1280x900`)
- **종합 결과**: **전체 통과 (2 / 2 PASS)**

---

## 1. 테스트 요약

| 번호 | 엔드포인트 | 메서드 | 예상 결과 | 실제 결과 | 상태 |
|---|---|---|---|---|---|
| 1 | `/health` | `GET` | `200 OK`, `{"status": "ok"}` | `200 OK`, `{"status": "ok"}` | ✅ PASS |
| 2 | `/api/convert` | `POST` | `200 OK`, `converted_text` 등 3개 필드 반환 | `200 OK`, Upstage `solar-pro4` 변환 응답 정상 반환 | ✅ PASS |

---

## 2. Swagger UI 초기 화면

- `http://localhost:8000/docs` 접속 시 `업무 말투 변환기 API (0.1.0, OAS 3.1)` 및 등록된 엔드포인트(`POST /api/convert`, `GET /health`)가 정상 표시됨.

![Swagger UI 초기 화면](./01_swagger_overview-2026-12-28T06-45-57-349Z.png)

---

## 3. 상세 테스트 결과

### 3-1. `GET /health` (Health Check)
- **요청 URL**: `http://localhost:8000/health`
- **응답 상태 코드**: `200 OK`
- **응답 본문**:
  ```json
  {
    "status": "ok"
  }
  ```
- **응답 헤더**: `content-type: application/json`, `server: uvicorn`

![GET /health 테스트 결과](./02_health_check_result-2026-12-28T06-46-43-825Z.png)

---

### 3-2. `POST /api/convert` (말투 변환 API)
- **요청 URL**: `http://localhost:8000/api/convert`
- **요청 본문**:
  ```json
  {
    "text": "내일까지 보고서 제출 어려울 것 같음",
    "target_audience": "boss"
  }
  ```
- **응답 상태 코드**: `200 OK`
- **응답 본문**:
  ```json
  {
    "converted_text": "죄송합니다만, 내일 예정된 보고서 제출이 어려울 것으로 예상됩니다. 준비에 조금 더 시간이 필요할 것 같습니다. 죄송한 말씀 드리며, 양해 부탁드립니다.",
    "target_audience": "boss",
    "original_text": "내일까지 보고서 제출 어려울 것 같음"
  }
  ```
- **응답 헤더**: `access-control-allow-origin: *`, `content-type: application/json`, `server: uvicorn`

![POST /api/convert 테스트 결과](./03_convert_api_result-2026-12-28T06-47-11-931Z.png)
