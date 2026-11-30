import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, ApiError, DEMO_PASSWORD, STATIC } from "../api";
import { Loading, Logo, useSession } from "../components/ui";
import { VideoGuide } from "../components/VideoGuide";

/** Sign-in: surname, role, password. The server checks the password and signs a token with the role;
 *  the surname labels the audit log. The serverless demo checks the shared demo password itself. */
export default function Login() {
  const { meta, signIn } = useSession();
  const nav = useNavigate();
  const [surname, setSurname] = useState("");
  const [role, setRole] = useState<string>("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const clean = surname.trim().replace(/\s+/g, " ");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const u = meta?.users.find((x) => x.key === role);
    if (clean.length < 2) return setErr("Введите фамилию");
    if (!u) return setErr("Выберите должность");
    if (!password) return setErr("Введите пароль");
    setBusy(true);
    setErr(null);
    try {
      if (STATIC) {
        if (password !== DEMO_PASSWORD) throw new ApiError(401, "Неверный пароль");
        signIn({ ...u, surname: clean });
      } else {
        const r = await api.post<{ token: string; name: string }>("/api/login", { role, surname: clean, password });
        signIn({ ...u, surname: r.name, token: r.token });
      }
      nav("/", { replace: true });
    } catch (x) {
      setErr((x as ApiError).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="signin">
      <div className="signin-card rise">
        <Logo />
        <h1 style={{ marginTop: 22 }}>Вход сотрудника</h1>
        <p className="muted" style={{ marginTop: 8 }}>Доступ есть у четырёх сотрудников фермы. Что можно вносить, зависит от должности.</p>
        {!meta ? (
          <Loading what="Загружаем данные" />
        ) : (
          <form onSubmit={submit} noValidate>
            <label className="field">
              Фамилия
              <input className="input" autoFocus autoComplete="family-name" value={surname} maxLength={40}
                onChange={(e) => setSurname(e.target.value)} placeholder="Например, Даулетова" />
            </label>
            <div className="field" role="radiogroup" aria-label="Должность">
              <span style={{ fontSize: 15, fontWeight: 500 }}>Должность</span>
              <div className="roles">
                {meta.users.map((u) => (
                  <button type="button" key={u.key} role="radio" aria-checked={role === u.key} className="role" onClick={() => setRole(u.key)}>
                    <b>{u.role_label}</b>
                  </button>
                ))}
              </div>
            </div>
            <label className="field">
              Пароль
              <input className="input" type="password" autoComplete="current-password" value={password}
                onChange={(e) => setPassword(e.target.value)} />
            </label>
            {err && <p className="err-box" role="alert">{err}</p>}
            <button className="btn primary lg" type="submit" disabled={busy} style={{ justifyContent: "center" }}>{busy ? "Проверяем…" : "Войти"}</button>
            <div className="demo-cred">
              <b>Доступ для проверки</b>
              <span>любая фамилия · любая должность · пароль <code>{DEMO_PASSWORD}</code></span>
            </div>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <VideoGuide className="linkbtn" label="Видео: как это работает, 1 мин" />
              <Link to="/" className="faint">Назад</Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
