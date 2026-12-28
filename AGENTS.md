# AGENTS.md — 업무 말투 변환기 (biztalk_antigravity)

이 문서는 **업무 말투 변환기** 프로젝트의 개요와, Antigravity가 이 프로젝트를 개발·유지보수할 때 반드시 준수해야 할 규칙을 정의합니다.

---

## 1. 프로젝트 개요

- **프로젝트명**: 업무 말투 변환기 (`biztalk_antigravity`)
- **목적**: 사용자가 일상적·비격식적인 말투로 입력한 내용을 수신 대상에 맞는 적절한 비즈니스 언어로 자동 변환해주는 One Day 실습 웹 서비스
- **핵심 사용자 흐름**:
  1. 변환할 원문 입력
  2. 수신 대상 4종 중 하나 선택 (`boss` / `colleague` / `client` / `team`)
  3. FastAPI 백엔드 → LangChain + Upstage `solar-pro4` 호출 → 변환 결과 출력 및 클립보드 복사
- **참고 문서**:
  - [개요서_업무말투변환기.md](./개요서_업무말투변환기.md): 서비스 목적, 타겟 사용자, 전체 흐름
  - [PRD_업무말투변환기.md](./PRD_업무말투변환기.md): 완료 체크리스트, 기술 스택, 디렉토리 구조, API 명세, 구현 순서

---

## 2. 기술 스택 및 목표 구조

### 기술 스택
| 영역 | 기술 | 비고 |
|---|---|---|
| **프론트엔드** | HTML5, CSS3, Vanilla JavaScript (ES6+) | 프레임워크 미사용 |
| **백엔드** | Python 3.11+, FastAPI, Uvicorn, Pydantic | Swagger UI(`/docs`) 제공 |
| **AI 연동** | `langchain`, `langchain-upstage` | 모델: Upstage `solar-pro4` |
| **환경 변수** | `python-dotenv` | `.env` 내 `UPSTAGE_API_KEY` 관리 |
| **배포** | GitHub, Vercel | 프론트엔드·백엔드 연동 배포 |

### 목표 디렉토리 구조
> 현재 저장소는 초기 기획·환경 설정 단계이며, 아래 구조에 맞춰 구현을 진행합니다.

```text
biztalk_antigravity/
├── .agents/                    # 프로젝트 스킬(frontend-design, karpathy-guidelines) 및 MCP 설정
├── .venv/                      # Python 가상환경 (Git 제외)
├── backend/
│   ├── main.py                 # FastAPI 앱 진입점, CORS 및 정적 페이지 라우팅
│   ├── routers/
│   │   └── convert.py          # POST /api/convert 라우터
│   ├── services/
│   │   └── tone_converter.py   # LangChain + Upstage solar-pro4 연동 로직
│   ├── prompts/
│   │   └── templates.py        # 수신 대상별 프롬프트 템플릿
│   ├── models/
│   │   └── schemas.py          # Pydantic 요청/응답 스키마
│   └── requirements.txt        # 백엔드 의존성 목록
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
├── .env                        # API 키 등 환경 변수 (Git 제외)
├── .gitignore
├── AGENTS.md
├── PRD_업무말투변환기.md
└── 개요서_업무말투변환기.md
```

---

## 3. Antigravity 개발 및 행동 규칙

### 3-1. 바이브 코딩 3원칙 준수 (PRD 기반)
1. **완료 기준 우선 (Scope Discipline)**:
   - [PRD_업무말투변환기.md](./PRD_업무말투변환기.md)의 완료 체크리스트와 필수 기능(`F-01`~`F-06`) 구현에 집중합니다.
   - **제외 기능 임의 구현 금지**: 로그인/회원가입, DB 기반 변환 이력 저장, 과도한 에러 재시도 로직 등 범위 밖 기능은 사용자가 명시적으로 요청하지 않는 한 추가하지 않습니다.
2. **조사 먼저, 구현 나중 (Investigate First)**:
   - 외부 라이브러리(`langchain-upstage`, `fastapi` 등)나 `solar-pro4` API 연동 코드를 작성하기 전에 최신 패키지 호환성, 클래스/파라미터 사용법, 인증 방식을 먼저 확인합니다.
3. **버그 분석 먼저, 수정 나중 (Root Cause First)**:
   - 에러 발생 시 코드를 즉시 덮어쓰지 말고, 원인을 먼저 파악·설명한 뒤 최소한의 수정으로 해결합니다.

### 3-2. 코드 품질 및 작업 범위 (Karpathy Guidelines 연계)
- **외과적 변경 (Surgical Changes)**: 요청받은 기능과 직접 관련된 파일·코드만 수정하며, 기존 문서나 무관한 코드를 임의로 변경하지 않습니다.
- **단순성 유지**: One Day 프로젝트 성격에 맞게 불필요한 추상화나 과도한 엔지니어링을 지양하고, PRD에 정의된 모듈 구조(`models`, `prompts`, `services`, `routers`, `main.py`)를 충실히 따릅니다.
- **명확한 가정 및 검증**: 불확실한 요구사항은 추측하지 말고 사용자에게 확인하며, 구현 후에는 실행·테스트 결과를 기반으로 검증합니다.

### 3-3. API 및 데이터 계약 준수
- **`GET /health`**: 서버 상태 확인용 (`{"status": "ok"}`)
- **`POST /api/convert`**:
  - 요청: `{ "text": string (1자 이상), "target_audience": "boss" | "colleague" | "client" | "team" }`
  - 응답(200): `{ "converted_text": string, "target_audience": string, "original_text": string }`
  - 오류: 유효성 검증 실패 시 `422`, LLM 호출 실패 시 `500`
- **CORS 및 정적 서빙**: 프론트엔드에서 API 호출이 가능하도록 CORS를 설정하고, FastAPI에서 `index.html` 정적 페이지 라우팅 및 `/docs`(Swagger UI) 접근을 지원합니다.

### 3-4. 프론트엔드 구현 규칙
- HTML5 / CSS3 / Vanilla JS(ES6+)만을 사용하며, 별도 프론트엔드 프레임워크나 빌드 도구를 임의로 도입하지 않습니다.
- UI/UX 개선 작업 시 `.agents/skills/frontend-design/SKILL.md`의 가이드를 참고하되, 핵심 기능(입력, 4종 수신 대상 선택, 변환 버튼, 로딩 상태 표시, 결과 출력, 복사 버튼)이 명확히 동작하는 것을 최우선으로 합니다.

### 3-5. 보안 및 환경 설정 보호 (필수)
- **`.env` 파일 보호**: `.env` 파일의 내용을 읽거나, 터미널/응답에 출력하거나, 임의로 수정·커밋하지 않습니다. (필요 시 `.env.example` 등 예시 구조만 안내)
- **`.gitignore` 관리**: `.env`, `.venv/`, `__pycache__/`, `*.pyc`, `.DS_Store`, `node_modules/` 등 민감 파일 및 임시 산출물이 Git 추적에서 제외되도록 유지합니다.
- **명령 실행 주의**: 패키지 설치(`pip install` 등), 외부 API 호출 테스트, Git 상태 변경 작업 시 사용자 확인 절차를 준수하고, 파괴적 Git 명령(`push --force`, `reset --hard` 등)은 절대 자동 실행하지 않습니다.

---

## 4. 자주 쓰는 실행 및 검증 명령어

> Windows PowerShell 환경 기준입니다.

### 백엔드 로컬 실행
```powershell
cd backend
uvicorn main:app --reload --port 8000
```

### 동작 확인 URL
- **Swagger UI**: `http://localhost:8000/docs`
- **Health Check**: `http://localhost:8000/health`
- **프론트엔드**: `frontend/index.html` 또는 FastAPI 정적 라우팅 경로 접속
