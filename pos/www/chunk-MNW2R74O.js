// src/app/core/pos-utils.ts
var FAILURE_TEXT_PATTERN = /\b(incorrect|invalid|not found|no wallet|no member|no merchant|no staff|error|fail|failed|expired|unauthorized|forbidden|insufficient|missing|required|wrong|already|unable|denied|reject|rejected|cannot|bad request)\b/i;
var DATE_ONLY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
var LOCAL_DATETIME_PATTERN = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?$/;
function calculatePoints(amount) {
  if (!Number.isFinite(amount) || amount <= 0) {
    return 0;
  }
  return Math.floor(Math.round(amount * 100) / 100);
}
function parseApiDate(value) {
  if (!value) {
    return null;
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }
  const dateOnly = DATE_ONLY_PATTERN.exec(trimmed);
  if (dateOnly) {
    const year = Number(dateOnly[1]);
    const month = Number(dateOnly[2]) - 1;
    const day = Number(dateOnly[3]);
    const parsed2 = new Date(year, month, day);
    return Number.isNaN(parsed2.getTime()) ? null : parsed2;
  }
  const localMatch = LOCAL_DATETIME_PATTERN.exec(trimmed);
  if (localMatch) {
    const year = Number(localMatch[1]);
    const month = Number(localMatch[2]) - 1;
    const day = Number(localMatch[3]);
    const hour = Number(localMatch[4]);
    const minute = Number(localMatch[5]);
    const second = Number(localMatch[6]);
    const ms = localMatch[7] ? Number(localMatch[7].slice(0, 3).padEnd(3, "0")) : 0;
    const parsed2 = new Date(year, month, day, hour, minute, second, ms);
    return Number.isNaN(parsed2.getTime()) ? null : parsed2;
  }
  const normalized = trimmed.replace(/(\.\d{3})\d+/, "$1");
  const parsed = new Date(normalized);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}
function isVoucherExpired(expireDate, status, now = /* @__PURE__ */ new Date()) {
  if (status && status.trim().toLowerCase() === "expired") {
    return true;
  }
  const trimmed = expireDate?.trim() ?? "";
  if (!trimmed) {
    return false;
  }
  const parsed = parseApiDate(trimmed);
  if (!parsed) {
    return false;
  }
  const isDateOnly = DATE_ONLY_PATTERN.test(trimmed);
  const localMatch = LOCAL_DATETIME_PATTERN.exec(trimmed);
  const isMidnight = localMatch !== null && localMatch[4] === "00" && localMatch[5] === "00" && localMatch[6] === "00" && (!localMatch[7] || /^0+$/.test(localMatch[7]));
  if (isDateOnly || isMidnight) {
    const endOfDay = new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate(), 23, 59, 59, 999);
    return endOfDay.getTime() < now.getTime();
  }
  return parsed.getTime() < now.getTime();
}
function looksLikeFailureText(text) {
  const trimmed = text.trim();
  if (!trimmed) {
    return false;
  }
  return FAILURE_TEXT_PATTERN.test(trimmed);
}
function parseJsonOrTextError(rawBody, fallbackMessage) {
  const trimmed = rawBody?.trim() ?? "";
  if (!trimmed) {
    return fallbackMessage;
  }
  try {
    const parsed = JSON.parse(trimmed);
    if (typeof parsed === "string" && parsed.trim()) {
      return parsed.trim();
    }
    if (parsed && typeof parsed === "object") {
      const record = parsed;
      for (const key of ["Message", "message", "Error", "error", "Detail", "detail", "Title", "title"]) {
        const value = record[key];
        if (typeof value === "string" && value.trim()) {
          return value.trim();
        }
      }
    }
  } catch {
    return trimmed;
  }
  return fallbackMessage;
}
function generateReferenceNumber(prefix = "POS") {
  const safePrefix = prefix.replace(/[^A-Za-z0-9]/g, "").toUpperCase().slice(0, 8) || "POS";
  const now = /* @__PURE__ */ new Date();
  const datePart = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("");
  const timePart = [
    String(now.getHours()).padStart(2, "0"),
    String(now.getMinutes()).padStart(2, "0"),
    String(now.getSeconds()).padStart(2, "0")
  ].join("");
  const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "0");
  return `${safePrefix}-${datePart}-${timePart}-${randomPart}`;
}
function extractPhoneFromQr(rawValue) {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    return "";
  }
  if (/^tel:/i.test(trimmed)) {
    const telBody = trimmed.slice(4).split(/[?#;]/)[0] ?? "";
    return normalizePhoneCandidate(decodeSafe(telBody));
  }
  if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (parsed && typeof parsed === "object") {
        const record = parsed;
        for (const key of ["phoneNumber", "PhoneNumber", "phone", "Phone"]) {
          const candidate = record[key];
          if (typeof candidate === "string" && candidate.trim()) {
            return normalizePhoneCandidate(candidate);
          }
        }
      }
    } catch {
    }
  }
  const queryMatch = /[?&](?:phoneNumber|phone)=([^&#]+)/i.exec(trimmed);
  if (queryMatch?.[1]) {
    return normalizePhoneCandidate(decodeSafe(queryMatch[1]));
  }
  return normalizePhoneCandidate(trimmed);
}
function decodeSafe(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
function normalizePhoneCandidate(value) {
  const trimmed = value.trim();
  if (!trimmed) {
    return "";
  }
  if (/^[+\d\s\-()]+$/.test(trimmed)) {
    return trimmed.replace(/[\s\-()]/g, "");
  }
  return trimmed;
}

// src/environments/environment.ts
var environment = {
  production: false,
  apiBaseUrl: "",
  jwtUserName: "user",
  jwtPassword: "user",
  groupPrefix: "G3-Nicholas"
};

// src/app/models/pos.models.ts
var PosApiError = class extends Error {
  constructor(message, status, rawBody) {
    super(message);
    this.status = status;
    this.rawBody = rawBody;
    this.name = "PosApiError";
  }
};

export {
  environment,
  PosApiError,
  calculatePoints,
  parseApiDate,
  isVoucherExpired,
  looksLikeFailureText,
  parseJsonOrTextError,
  generateReferenceNumber,
  extractPhoneFromQr
};
//# debugId=10b7ffe3-61a2-55e4-8eaa-74b4e5ab81bf
//# sourceMappingURL=chunk-MNW2R74O.js.map
