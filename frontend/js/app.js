const API_BASE =
  window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
    ? window.location.port === "8000"
      ? ""
      : "http://localhost:8000"
    : "";

const targetButtons = document.querySelectorAll(".target-btn");
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const convertBtn = document.getElementById("convertBtn");
const copyBtn = document.getElementById("copyBtn");
const copyStatus = document.getElementById("copyStatus");
const errorMessage = document.getElementById("errorMessage");
const loadingIndicator = document.getElementById("loadingIndicator");

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
}

function clearError() {
  errorMessage.textContent = "";
  errorMessage.hidden = true;
}

function setLoading(isLoading) {
  convertBtn.disabled = isLoading;
  convertBtn.textContent = isLoading ? "변환 중..." : "변환하기";
  loadingIndicator.hidden = !isLoading;
}

targetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    targetButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    clearError();
  });
});

async function convertTone() {
  clearError();
  copyStatus.textContent = "";

  const text = inputText.value.trim();
  const activeTarget = document.querySelector(".target-btn.active");
  const targetAudience = activeTarget?.dataset.target;

  if (!targetAudience) {
    showError("받는 사람을 선택해 주세요.");
    return;
  }

  if (!text) {
    showError("변환할 내용을 입력해 주세요.");
    inputText.focus();
    return;
  }

  setLoading(true);
  copyBtn.disabled = true;

  try {
    const response = await fetch(`${API_BASE}/api/convert`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        target_audience: targetAudience,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "변환 요청 처리 중 오류가 발생했습니다.");
    }

    outputText.value = data.converted_text;
    copyBtn.disabled = !data.converted_text;
  } catch (error) {
    showError(error.message || "서버와 통신할 수 없습니다. 잠시 후 다시 시도해 주세요.");
  } finally {
    setLoading(false);
  }
}

function showCopySuccess() {
  copyStatus.textContent = "복사되었습니다.";
  setTimeout(() => {
    copyStatus.textContent = "";
  }, 2000);
}

async function copyResult() {
  const result = outputText.value;
  if (!result) return;

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(result);
      showCopySuccess();
      return;
    }
  } catch {
    // Clipboard API 실패 시 execCommand fallback 시도
  }

  try {
    outputText.focus();
    outputText.select();
    const copied = document.execCommand("copy");
    if (!copied) {
      throw new Error("Copy command rejected");
    }
    showCopySuccess();
  } catch {
    showError("클립보드 복사에 실패했습니다. 직접 선택해 복사해 주세요.");
  }
}

convertBtn.addEventListener("click", convertTone);
copyBtn.addEventListener("click", copyResult);
