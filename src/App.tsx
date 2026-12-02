import { useMemo, useState } from "react";

type Hero = {
  name: string;
  title: string;
  description: string;
  glyph: string;
  color: string;
  stat: string;
};

const heroes: Hero[] = [
  {
    name: "Катя",
    title: "Бывший Историк, Хранительница Чипсов",
    description: "Летописец мира: знает, кто виноват, с XVII века.",
    glyph: "К",
    color: "#7d8250",
    stat: "АРХИВ: 99",
  },
  {
    name: "Илья",
    title: "Связист Дальнего Эфира",
    description: "Всегда на связи, кроме момента мытья посуды.",
    glyph: "И",
    color: "#7b596f",
    stat: "СИГНАЛ: 87",
  },
  {
    name: "Алекс",
    title: "Шитцу-Страж",
    description: "Начальник охраны, гоняет шуршание пакетов.",
    glyph: "А",
    color: "#966c48",
    stat: "БДИТЕЛЬНОСТЬ: ∞",
  },
  {
    name: "Сима",
    title: "Режиссёрка Дивана",
    description: "Решает, кто где сидит, никого не спрашивает.",
    glyph: "С",
    color: "#655376",
    stat: "ВЛАСТЬ: 100",
  },
];

const locations = [
  ["01", "Тоцкое-2", "Служебная квартира", "Убежище с двумя хвостатыми жителями. Вход через зеркало, выход — как получится."],
  ["02", "Оренбургские степи", "Весь прошлый сезон лета", "Бескрайняя равнина. Степь смотрит на вас. Просим не смотреть в ответ слишком долго."],
  ["03", "Оренбург", "Медный град", "Посещён дважды, поэтому считается почти родным. Башни звенят, асфальт хранит тепло."],
  ["04", "Диван Симы", "Спорная территория", "Границы меняются каждый вечер. Дипломатические переговоры запрещены самой Симой."],
];

const episodes = [
  ["23.03.2023", "Открытие портала", "Зеркало повело себя подозрительно. Катя вошла первой, Илья — с удлинителем."],
  ["ЛЕТО / 2023", "Лето в степи", "Герои выгуливали горизонт. Горизонт оказался послушным, но домой не просился."],
  ["СВОДКА 03", "Оренбург. Заход первый", "Медный град обнаружен, осмотрен и признан существующим."],
  ["СВОДКА 04", "Оренбург. Заход второй", "Повторный вход подтвердил: город всё ещё медный, кофе всё ещё нужен."],
  ["ДЕЛО №5", "Холодная война", "Алекс против Симы за диван. Потерь нет. Шерсть — повсюду."],
];

const laws = [
  "Чипсы делятся пополам, кроме последнего.",
  "Степь не обсуждается, степь переживается.",
  "Кошка всегда права.",
  "Алексу чесать пузико при каждом входе.",
];

const quizResults = {
  archive: ["КАТЯ", "Вы — ходячая сноска. Даже случайные мысли храните в трёх экземплярах."],
  signal: ["ИЛЬЯ", "Ваш сигнал ловится даже за зеркалом. Иногда — вместе с вами."],
  guard: ["АЛЕКС", "Вы охраняете дом от пакетов, сквозняков и необъявленных печений."],
  sofa: ["СИМА", "Поздравляем. Вы главная. Хотя вы и так это знали."],
} as const;

export default function App() {
  const days = useMemo(
    () => Math.floor((Date.now() - new Date("2023-03-23T00:00:00").getTime()) / 86400000),
    [],
  );
  const [profession, setProfession] = useState("");
  const [quiz, setQuiz] = useState<keyof typeof quizResults | null>(null);
  const [loved, setLoved] = useState(false);
  const [runaway, setRunaway] = useState({ x: 0, y: 0 });

  const dodge = () => {
    const angle = Math.random() * Math.PI * 2;
    setRunaway({ x: Math.cos(angle) * 95, y: Math.sin(angle) * 45 });
  };

  return (
    <main>
      <div className="noise" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#top">ЗАЗЕРКАЛЬЕ // Т-2</a>
        <nav aria-label="Навигация">
          <a href="#heroes">ОБИТАТЕЛИ</a>
          <a href="#locations">КАРТА</a>
          <a href="#chronicles">ЛЕТОПИСЬ</a>
        </nav>
        <span className="signal">● СИГНАЛ ЕСТЬ</span>
      </header>

      <section className="hero" id="top">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="coordinates">51°41′N 52°45′E<br />СЕКТОР: ЗЕРКАЛО-01</div>
        <div className="hero-content">
          <p className="eyebrow">Нелицензированная энциклопедия вселенной</p>
          <h1><span>ЗАЗЕРКАЛЬЕ:</span><br />Тоцкое-2</h1>
          <p className="lead">Мир, куда попадают через зеркало в служебной квартире. Назад можно, но зачем?</p>
          <a className="enter-button" href="#heroes"><span>ВОЙТИ В АРХИВ</span><b>↓</b></a>
        </div>
        <div className="day-counter">
          <span>ДНЕЙ В ЗАЗЕРКАЛЬЕ</span>
          <strong>{days.toLocaleString("ru-RU")}</strong>
          <small>с 23.03.2023 · счётчик не врёт</small>
        </div>
        <div className="scroll-cue">ЛИСТАЙТЕ МЕДЛЕННО — МИР ПРОГРУЖАЕТСЯ</div>
      </section>

      <section className="section heroes-section" id="heroes">
        <div className="section-heading">
          <p className="eyebrow">ФАЙЛЫ ОБЪЕКТОВ / 04</p>
          <h2>Главные действующие лица</h2>
          <p>Наведите курсор для рассекречивания. Не кормить после полуночи — кроме всех.</p>
        </div>
        <div className="hero-cards">
          {heroes.map((hero, index) => (
            <article className="flip-card" key={hero.name}>
              <div className="flip-card-inner">
                <div className="card-face card-front">
                  <span className="card-index">0{index + 1} // ОБЪЕКТ</span>
                  <div className="avatar" style={{ "--hero-color": hero.color } as React.CSSProperties}>
                    <span>{hero.glyph}</span>
                    <i />
                  </div>
                  <h3>{hero.name}</h3>
                  <p>{hero.title}</p>
                  <span className="inspect">НАВЕСТИ ДЛЯ ДОПУСКА ↻</span>
                </div>
                <div className="card-face card-back">
                  <span className="card-index">ДОПУСК ПОЛУЧЕН</span>
                  <div className="big-glyph">{hero.glyph}</div>
                  <h3>{hero.name}</h3>
                  <blockquote>«{hero.description}»</blockquote>
                  <span className="stat">{hero.stat}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="locations-section" id="locations">
        <div className="landscape-strip">
          <div>
            <p className="eyebrow">КАРТОГРАФИЯ НЕВОЗМОЖНОГО</p>
            <h2>Четыре места,<br />где всё случилось</h2>
          </div>
          <p className="map-note">Карта составлена по памяти, шерсти<br />и двум чекам из Оренбурга.</p>
        </div>
        <div className="location-list">
          {locations.map(([number, name, tag, text]) => (
            <article className="location" key={number}>
              <span className="location-number">{number}</span>
              <div><p>{tag}</p><h3>{name}</h3></div>
              <p className="location-copy">{text}</p>
              <span className="diamond">◇</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section chronicles" id="chronicles">
        <div className="section-heading split">
          <div><p className="eyebrow">АРХИВ СОБЫТИЙ</p><h2>Сводки Летописного</h2></div>
          <p>Восстановлено Катей по обрывкам памяти и истории браузера.</p>
        </div>
        <div className="timeline">
          {episodes.map(([date, title, text], i) => (
            <article className="episode" key={title}>
              <div className="episode-marker"><span>{i + 1}</span></div>
              <time>{date}</time>
              <div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="interact-section">
        <div className="terminal profession">
          <span className="window-title">ПРОФОРИЕНТАЦИЯ.EXE</span>
          <div className="terminal-body">
            <p className="prompt">&gt; ВЫБЕРИТЕ ПРОФЕССИЮ</p>
            {["сортировать чипсы", "выгуливать степь", "управлять Симой"].map((item) => (
              <button key={item} onClick={() => setProfession(item)} className={profession === item ? "selected" : ""}>
                <span>[ ]</span> {item}
              </button>
            ))}
            {profession && <div className="terminal-result">РЕЗУЛЬТАТ: <strong>СИМА ГЛАВНАЯ</strong><small>Другие вакансии временно отменены Симой.</small></div>}
          </div>
        </div>

        <div className={`cat-question ${loved ? "loved" : ""}`}>
          <p className="eyebrow">ОБЯЗАТЕЛЬНАЯ ПРОВЕРКА</p>
          <div className="cat-face"><i /><i /><span>×　×</span><b>⌄</b></div>
          <h2>{loved ? "Решение принято верно" : "Погладить кошку?"}</h2>
          <div className="cat-actions">
            <button className="yes" onClick={() => setLoved(true)}>{loved ? "ЕЩЁ РАЗ" : "ДА"}</button>
            {!loved && <button className="no" onMouseEnter={dodge} onClick={dodge} style={{ transform: `translate(${runaway.x}px, ${runaway.y}px)` }}>НЕТ</button>}
          </div>
          {loved && <div className="confetti" aria-hidden="true">{Array.from({ length: 28 }).map((_, i) => <span key={i} style={{ "--i": i } as React.CSSProperties}>{i % 3 === 0 ? "♥" : "◆"}</span>)}</div>}
        </div>
      </section>

      <section className="section quiz-section">
        <div className="quiz-intro">
          <p className="eyebrow">ТЕСТ НА СОВМЕСТИМОСТЬ С РЕАЛЬНОСТЬЮ</p>
          <h2>Кто ты из<br />Зазеркалья?</h2>
          <p>Один вопрос. Научная точность — примерно как у прогноза погоды в степи.</p>
        </div>
        <div className="quiz-panel">
          {!quiz ? (
            <>
              <span className="question-number">ВОПРОС 01 / 01</span>
              <h3>В квартире подозрительно тихо.<br />Ваши действия?</h3>
              <div className="quiz-options">
                <button onClick={() => setQuiz("archive")}><b>A</b>Записать в летопись</button>
                <button onClick={() => setQuiz("signal")}><b>Б</b>Проверить связь</button>
                <button onClick={() => setQuiz("guard")}><b>В</b>Обнюхать пакет</button>
                <button onClick={() => setQuiz("sofa")}><b>Г</b>Занять весь диван</button>
              </div>
            </>
          ) : (
            <div className="quiz-result">
              <span>СИСТЕМА ОПОЗНАЛА ВАС КАК</span>
              <strong>{quizResults[quiz][0]}</strong>
              <p>{quizResults[quiz][1]}</p>
              <button onClick={() => setQuiz(null)}>ПЕРЕПРОЙТИ ТЕСТ ↺</button>
            </div>
          )}
        </div>
      </section>

      <section className="laws-section">
        <div className="laws-card">
          <span className="seal">Т-2</span>
          <p className="eyebrow">УТВЕРЖДЕНО ХВОСТАТЫМ СОВЕТОМ</p>
          <h2>Законы мира</h2>
          <ol>
            {laws.map((law, i) => <li key={law}><span>{String(i + 1).padStart(2, "0")}</span><p>{law}</p></li>)}
          </ol>
          <p className="fineprint">Незнание законов освобождает только Симу. Остальным — читать вслух.</p>
        </div>
      </section>

      <section className="letter-section">
        <div className="letter">
          <span className="tape" />
          <p className="letter-meta">ЛИЧНОЕ ДЕЛО // НЕ АРХИВИРОВАТЬ</p>
          <p>Илья, ты мой любимый источник.</p>
          <p>Проверила по всем архивам Зазеркалья: лучшего нет.</p>
          <p>Люблю тебя.</p>
          <strong>— Катя</strong>
          <div className="heart-stamp">К + И<br /><span>23.03.23</span></div>
        </div>
        <p className="narrator">«И жили они долго, счастливо и немного странно.<br />Как и положено в хорошей летописи.»</p>
      </section>

      <footer>
        <span>ЗАЗЕРКАЛЬЕ: ТОЦКОЕ-2</span>
        <p>СДЕЛАНО ИЗ ЛЮБВИ, ШЕРСТИ И ПИКСЕЛЕЙ</p>
        <a href="#top">НАВЕРХ ↑</a>
      </footer>
    </main>
  );
}
