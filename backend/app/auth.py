"""Sign-in and roles.

Sign-in is surname + role + password (``POST /api/login``). The server checks the password and issues
a signed token (HMAC-SHA256, 12 hours); every write carries it and the server takes the role from the
token, never from the page. The demo has one shared password per installation (``BOVIID_PASSWORD``);
a pilot puts real accounts behind the same ``ROLE_PERMISSIONS`` table.
``BOVIID_REQUIRE_LOGIN=0`` (tests only) still accepts the old role header."""

from __future__ import annotations

import base64
import hashlib
import hmac
import json
import os
import re
import secrets
import time
from urllib.parse import unquote
from dataclasses import dataclass, replace

from fastapi import Depends, Header, HTTPException

PASSWORD = os.environ.get("BOVIID_PASSWORD", "bovi2026")
SECRET = (os.environ.get("BOVIID_SECRET") or secrets.token_hex(32)).encode()
REQUIRE_LOGIN = os.environ.get("BOVIID_REQUIRE_LOGIN", "1") != "0"
TOKEN_TTL = 12 * 3600


@dataclass(frozen=True)
class User:
    key: str
    name: str
    role: str
    role_label: str
    duties: str


# The farm gives system access to four people; each covers several sections of the work
# (the mentor's example: the zootechnician keeps the register, inseminates and records movements).
# ``duties`` lists those sections, separated by " · ".
USERS: dict[str, User] = {u.key: u for u in (
    User("zootech", "Ахметова А.", "zootech", "Зоотехник",
         "реестр · осеменение · перемещения · отёлы и телята"),
    User("vet", "Нурланова Д.", "vet", "Ветврач", "лечение · ветмероприятия и пробы · стоп-лист по молоку"),
    User("operator", "Оператор", "operator", "Оператор", "контрольные дойки · отёлы · перемещения"),
    User("manager", "Руководитель", "manager", "Руководитель", "картина стада · потери · перенос данных"),
)}

# what each role may write; everyone may read the passport and the herd
ROLE_PERMISSIONS: dict[str, set[str]] = {
    "zootech": {"insemination", "calving", "movement", "animal", "issue"},
    "vet": {"treatment", "vet_action", "issue"},
    "operator": {"milk_test", "calving", "movement"},
    "manager": {"import", "issue"},
}

_NAME = re.compile(r"[^A-Za-zА-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі .\-]")


def _display_name(raw: str | None) -> str | None:
    """The surname typed at the demo sign-in. It is a label for the audit log only:
    what the person may write is still decided by the role on the server."""
    if not raw:
        return None
    raw = unquote(raw)  # browsers send header values percent-encoded
    name = " ".join(_NAME.sub("", raw).split())[:40]
    return name or None


def _b64(b: bytes) -> str:
    return base64.urlsafe_b64encode(b).rstrip(b"=").decode()


def issue_token(role: str, name: str) -> str:
    body = _b64(json.dumps({"r": role, "n": name, "e": int(time.time()) + TOKEN_TTL}, ensure_ascii=False).encode())
    sig = _b64(hmac.new(SECRET, body.encode(), hashlib.sha256).digest())
    return f"{body}.{sig}"


def read_token(token: str) -> tuple[str, str] | None:
    try:
        body, sig = token.split(".", 1)
        good = _b64(hmac.new(SECRET, body.encode(), hashlib.sha256).digest())
        if not hmac.compare_digest(sig, good):
            return None
        data = json.loads(base64.urlsafe_b64decode(body + "=" * (-len(body) % 4)))
        return (data["r"], data["n"]) if data["e"] > time.time() else None
    except (ValueError, KeyError, json.JSONDecodeError):
        return None


def login(role: str, surname: str, password: str) -> tuple[User, str]:
    user = USERS.get(role)
    if user is None:
        raise HTTPException(422, "Выберите должность")
    name = _display_name(surname)
    if not name or len(name) < 2:
        raise HTTPException(422, "Введите фамилию")
    if not hmac.compare_digest(password.encode(), PASSWORD.encode()):
        raise HTTPException(401, "Неверный пароль")
    return replace(user, name=name), issue_token(role, name)


def current_user(authorization: str | None = Header(default=None),
                 x_user: str | None = Header(default=None),
                 x_user_name: str | None = Header(default=None)) -> User:
    if authorization and authorization.lower().startswith("bearer "):
        got = read_token(authorization[7:].strip())
        if got is None or got[0] not in USERS:
            raise HTTPException(401, "Сессия истекла — войдите снова")
        return replace(USERS[got[0]], name=got[1])
    if REQUIRE_LOGIN:
        raise HTTPException(401, "Войдите: фамилия, должность и пароль")
    user = USERS.get(x_user or "")
    if user is None:
        raise HTTPException(401, "Выберите роль для входа")
    name = _display_name(x_user_name)
    return replace(user, name=name) if name else user


def require(permission: str):
    def dep(user: User = Depends(current_user)) -> User:
        if permission not in ROLE_PERMISSIONS.get(user.role, set()):
            raise HTTPException(403, f"Роль «{user.role_label}» не вносит такие данные")
        return user
    return dep
