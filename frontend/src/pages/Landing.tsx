import { Link } from "react-router-dom";
import { fmtDate } from "../api";
import CowStage from "../components/CowStage";
import { Logo } from "../components/ui";
import { VideoGuide } from "../components/VideoGuide";
import type { Meta } from "../components/ui";

/** Front page: the name in the fog, the animal in the light, one way in. No slogans. */
export default function Landing({ meta }: { meta: Meta | null }) {
  return (
    <div className="land2">
      <header className="land2-top">
        <Logo />
        <div className="row" style={{ gap: 10 }}>
            <Link to="/vhod" className="btn">Войти в систему</Link>
        </div>
      </header>

      <section className="land2-stage" aria-label="BoviID">
        <CowStage hero word="BoviID" inv={1261} inzh="KZT958790888" latest={null} breed="Голштинская" />
      </section>

      <footer className="land2-foot">
        <div className="row" style={{ gap: 10 }}>
          <Link to="/vhod" className="btn primary lg">Войти</Link>
          <VideoGuide className="btn lg land-video" />
        </div>
        <span>
          Цифровой паспорт КРС · ТОО «Якорь-СК»
          {meta && <> · данные по {fmtDate(meta.as_of)}</>}
        </span>
      </footer>
    </div>
  );
}
