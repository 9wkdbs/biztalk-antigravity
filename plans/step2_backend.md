# STEP 2. 백엔드 구현 계획

> **참고 문서**: [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) > `8. 단계별 구현 순서 > STEP 2. 백엔드 구현`  
> **규칙 기준**: [AGENTS.md](../AGENTS.md)

---

## 1. 목표
FastAPI 기반 백엔드 서버를 구현하여 `GET /health`, `POST /api/convert`, Swagger UI(`/docs`), CORS, 정적 페이지(`index.html`) 라우팅을 제공하고, LangChain(`langchain-upstage`)을 통해 Upstage `solar-pro4` 모델과 정상 연동합니다.

---

## 2. 사전 조사 결과 (`context7` 확인)
- **`langchain-upstage` (`0.7.7`)**:
  - `from langchain_upstage import ChatUpstage` 사용
  - `UPSTAGE_API_KEY` 환경 변수를 자동 로드(`python-dotenv`의 `load_dotenv()` 선행 호출)
  - 공식 모델 ID: `"solar-pro4"` (`ChatUpstage(model="solar-pro4")`)
  - `from langchain_core.messages import SystemMessage, HumanMessage`로 메시지를 구성하여 `invoke()` 호출 후 `response.content` 반환

---

## 3. 구현 순서 및 파일별 계획

| 순서 | 파일 경로 | 구현 내용 |
|---|---|---|
| 1 | `backend/models/schemas.py` | - `ConvertRequest`: `text` (`min_length=1`), `target_audience` (`Literal["boss", "colleague", "client", "team"]`)<br>- `ConvertResponse`: `converted_text`, `target_audience`, `original_text` |
| 2 | `backend/prompts/templates.py` | - 수신 대상 4종(`boss`, `colleague`, `client`, `team`)별 시스템 프롬프트 딕셔너리 `PROMPTS` 정의 |
| 3 | `backend/services/tone_converter.py` | - `load_dotenv()`로 `.env` 로드<br>- `ChatUpstage(model="solar-pro4")` 인스턴스 생성 및 `SystemMessage` + `HumanMessage` 기반 `convert_tone(text, target_audience)` 구현 |
| 4 | `backend/routers/convert.py` | - `POST /api/convert` 엔드포인트 구현 (`APIRouter`)<br>- 변환 서비스 호출 및 실패 시 HTTP `500` (`"LLM API 호출 중 오류가 발생했습니다."`) 반환 |
| 5 | `backend/main.py` | - FastAPI 앱 생성 및 `CORSMiddleware` 설정<br>- `GET /health` → `{"status": "ok"}`<br>- `convert.router` 등록 (`prefix="/api"`)<br>- 정적 페이지(`frontend/index.html`) 및 정적 자산(`/css`, `/js`) 라우팅 구성 |

---

## 4. 완료 기준 및 검증 계획
구현 완료 후 아래 항목을 순서대로 검증하고, [PRD_업무말투변환기.md](../PRD_업무말투변환기.md)의 `2. 완료 체크리스트`와 `8. 단계별 구현 순서(STEP 2)`를 업데이트합니다.

1. **로컬 서버 기동**: `uvicorn main:app --port 8000` (작업 디렉토리 `backend/`) 정상 실행 확인
2. **Health Check**: `GET /health` → `200 OK`, `{"status": "ok"}` 확인
3. **Swagger UI**: `GET /docs` → `200 OK` 정상 접근 확인
4. **변환 API 테스트 (`POST /api/convert`)**:
   - 유효성 검증 오류 케이스(빈 `text` 또는 잘못된 `target_audience`) → `422` 응답 확인
   - 정상 요청(`boss` 등) → `200 OK` 및 `converted_text`, `target_audience`, `original_text` 반환 확인 (단, 실제 외부 LLM API 호출은 사용자 승인 하에 테스트)

---

## 5. 주의 사항
- **범위 제한**: 로그인, DB 저장, 복잡한 재시도 로직 등 PRD Out of Scope 기능은 구현하지 않습니다.
- **보안**: `.env` 파일은 코드 내에서 `load_dotenv()`로만 로드하며, 내용을 읽거나 로그에 출력하지 않습니다.
- **외부 API 호출**: 실제 Upstage API 호출 검증 시 외부 네트워크 요청이 발생하므로 실행 전 안내합니다.
