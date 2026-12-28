# STEP 1. 환경 준비 구현 계획

> **참고 문서**: [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) > `8. 단계별 구현 순서 > STEP 1. 환경 준비`  
> **규칙 기준**: [AGENTS.md](../AGENTS.md)

---

## 1. 목표
백엔드(FastAPI + LangChain + Upstage `solar-pro4`) 및 프론트엔드(HTML/CSS/Vanilla JS) 개발을 시작할 수 있도록 프로젝트 디렉토리 구조, Git 제외 설정, 최신 의존성 명세, Python 가상환경(`.venv`) 구성을 완료합니다.

---

## 2. 세부 작업 계획

| 순서 | 작업 항목 | 상세 내용 | 상태 |
|---|---|---|---|
| 1 | GitHub 레포지토리 확인 | 원격 저장소(`origin`) 연결 상태 확인 (`https://github.com/9wkdbs/biztalk-antigravity.git`) | ✅ 완료 |
| 2 | 디렉토리 구조 생성 | `backend/` (`routers`, `services`, `prompts`, `models`) 및 `frontend/` (`css`, `js`) 폴더 생성 | ✅ 완료 |
| 3 | `.gitignore` 작성 | `.env`, `.venv/`, `__pycache__/`, `*.pyc`, `.DS_Store`, `node_modules/` 포함 | ✅ 완료 |
| 4 | `.env` 파일 확인 | 기존 `.env` 파일 존재 확인 (보안 규칙상 내용 열람·출력·수정 금지) | ✅ 완료 |
| 5 | `backend/requirements.txt` 작성 | `context7` 및 PyPI 최신 버전 확인 후 의존성 명시<br>(`fastapi==0.169.1`, `uvicorn==0.58.0`, `langchain==1.7.1`, `langchain-upstage==0.7.7`, `python-dotenv==1.2.5`, `pydantic==2.14.4`) | ✅ 완료 |
| 6 | 가상환경 생성 및 패키지 설치 | Python 3.12.10 기반 `.venv/` 생성 및 `.venv\Scripts\python.exe -m pip install -r backend\requirements.txt` 설치 완료 | ✅ 완료 |
| 7 | 문서 최신화 | 설치 및 검증 완료 후 `PRD_업무말투변환기.md`의 `2. 완료 체크리스트` 및 `8. 단계별 구현 순서(STEP 1)`에 `[x]` 체크표시 반영 | ✅ 완료 |

---

## 3. 주의 및 승인 필요 사항
- **패키지 설치 (`pip install`)**:
  - **영향 범위**: `C:\InspireCamp8\VibeCoding\biztalk_antigravity\.venv\`
  - **설치 대상**: `backend/requirements.txt`에 명시된 6개 패키지 및 하위 의존성
  - **실행 조건**: 사용자 확인(`yes` 또는 승인) 후 실행하며, 네트워크 접근이 필요하므로 샌드박스 외부 실행(`BypassSandbox`)이 필요할 수 있음.

---

## 4. 완료 기준 (검증 방법)
1. `.venv\Scripts\python.exe -m pip list` 실행 시 `fastapi`, `uvicorn`, `langchain`, `langchain-upstage`, `python-dotenv`, `pydantic` 정상 설치 확인
2. `backend/`, `frontend/`, `.gitignore`, `.venv/` 구조가 `PRD_업무말투변환기.md`와 일치하는지 확인
3. `PRD_업무말투변환기.md` 내 STEP 1 및 관련 체크리스트 `[x]` 업데이트 완료
