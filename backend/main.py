"""FastAPI 메인 애플리케이션 진입점."""

import sys
from pathlib import Path

_BACKEND_DIR = str(Path(__file__).resolve().parent)
if _BACKEND_DIR not in sys.path:
    sys.path.insert(0, _BACKEND_DIR)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from routers import convert

app = FastAPI(title="업무 말투 변환기 API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(convert.router, prefix="/api")

_FRONTEND_DIR = Path(__file__).resolve().parent.parent / "frontend"

if (_FRONTEND_DIR / "css").is_dir():
    app.mount("/css", StaticFiles(directory=_FRONTEND_DIR / "css"), name="css")

if (_FRONTEND_DIR / "js").is_dir():
    app.mount("/js", StaticFiles(directory=_FRONTEND_DIR / "js"), name="js")


@app.get("/health")
def health_check() -> dict[str, str]:
    """서버 상태 확인 엔드포인트."""
    return {"status": "ok"}


@app.get("/", include_in_schema=False)
def serve_index():
    """정적 페이지(index.html) 라우팅."""
    index_file = _FRONTEND_DIR / "index.html"
    if index_file.is_file():
        return FileResponse(index_file)
    return {"message": "Frontend index.html is not created yet."}
