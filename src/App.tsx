import {
  Download,
  Link2,
  Share2,
  BatteryFull,
  Signal,
  Wifi,
  Users,
  Wallet,
  Zap,
  LogOut,
  ArrowUp,
  ArrowRight,
  Megaphone,
  BookOpen,
  Menu,
  X,
  CheckCheck,
} from 'lucide-preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import {
  available,
  choices,
  days,
  endings,
  messages,
  report,
  times,
  type Choice,
  type Run,
} from './engine';
import { Manual, Gallery, showGallery } from './Manual';
import { useGame } from './store';
import { metric } from './wibble';
import { resultCard } from './resultCard';
import { shareResult } from './shareResult';

function changes(s: Run, c: Choice) {
  if (!available(s, c)) return '잔액 또는 내 편이 부족해요';
  const delta = (name: string, n: number, unit = '') =>
    n ? name + ' ' + (n > 0 ? '+' : '') + n + unit : '';
  return (
    [
      delta('증거', c.evidence ?? 0, '개'),
      delta('통장', c.cash, '만'),
      delta('기력', Math.min(6 - s.energy, c.energy)),
      delta('내 편', Math.min(4 - s.allies, c.allies)),
    ]
      .filter(Boolean)
      .join(' · ') || '기력 유지'
  );
}

function Result({ run }: { run: Run }) {
  const { title, intro, summary } = report(run);
  const [notice, setNotice] = useState('');
  const [image, setImage] = useState('');
  const [manual, setManual] = useState('');
  const [busy, setBusy] = useState(false);
  const preview = useRef<HTMLDialogElement>(null);
  async function save() {
    setBusy(true);
    setNotice('');
    try {
      if (!image) setImage(await resultCard(run));
      preview.current?.showModal();
    } catch {
      setNotice('카드를 만들지 못했어요. 다시 시도해 주세요.');
    } finally {
      setBusy(false);
    }
  }
  async function share(linkOnly: boolean) {
    setNotice('');
    setManual('');
    setBusy(true);
    try {
      const outcome = await shareResult('[퇴사 버튼] ' + title + '\n' + summary, linkOnly);
      if (!outcome) return;
      if (outcome.kind) metric({ kind: outcome.kind, refCode: outcome.refCode });
      else setManual(outcome.manual);
      setNotice(outcome.notice);
    } finally {
      setBusy(false);
    }
  }

  const chosen = run.history.slice(-3);
  const caption = endings[run.ending!][1];
  const category =
    intro === '퇴사 증명서'
      ? '퇴사 처리 완료'
      : intro === '연차 신청서'
        ? '휴식 처리 완료'
        : '재직 중';
  return (
    <article className="result-card" aria-label={intro}>
      <div className="result-head">
        <div className="result-brand">
          <span>W</span>
          <div>
            WIBBLE OFFICE<small>인사 기록 보관함</small>
          </div>
        </div>
        <span className="result-number">NO. 0903</span>
      </div>
      <div className="result-content">
        <div className="result-label">
          {intro}
          <span>{category}</span>
        </div>
        <h1>{title}</h1>
        <div className="result-datetime">
          {days[run.day]}요일 · {times[run.day]} <span>사건 {run.day + 1} / 15</span>
        </div>
        <div className="result-metrics">
          <div>
            <strong>
              {run.evidence}
              <small>개</small>
            </strong>
            <span>모은 증거</span>
          </div>
          <div>
            <strong>
              {run.allies}
              <small>명</small>
            </strong>
            <span>내 편</span>
          </div>
          <div>
            <strong>
              {run.energy}
              <small>/6</small>
            </strong>
            <span>남은 기력</span>
          </div>
        </div>
        <section className="after-story">
          <div className="result-kicker">
            AFTER STORY <span>퇴사 후일담</span>
          </div>
          <p>{caption}</p>
        </section>
        <section className="result-history">
          <div className="result-kicker">
            MY CHOICES <span>나의 선택</span>
          </div>
          {chosen.length ? (
            <ol>
              {chosen.map((item) => (
                <li key={item.day}>
                  <div className="history-time">
                    {days[item.day]} <span>{times[item.day]}</span>
                  </div>
                  <div>
                    <b>“{item.label}”</b>
                    <p>{item.reaction}</p>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <p className="no-choices">
              첫 답장을 보내기 전에 퇴사했어요. 누구보다 빠른 결단이었네요.
            </p>
          )}
          {run.history.length > 3 && (
            <small>마지막 선택 3개를 보여드려요 · 총 {run.history.length}개</small>
          )}
        </section>
        <div className="last-message">
          <span>마지막으로 받은 메시지</span>“{messages[run.day][2]}”
        </div>
      </div>
      <div className="result-actions">
        <button disabled={busy} onClick={save}>
          <Download size={16} />
          카드 저장
        </button>
        <button disabled={busy} className="primary" onClick={() => share(false)}>
          <Share2 size={16} />
          공유하기
        </button>
        <button disabled={busy} onClick={() => share(true)}>
          <Link2 size={16} />
          링크 복사
        </button>
      </div>
      <dialog className="card-preview" ref={preview} aria-label="인사 기록 카드">
        {image && <img src={image} alt={intro + ' · ' + title} />}
        <p>이미지를 길게 눌러 저장할 수도 있어요.</p>
        <div className="result-actions">
          <button onClick={() => preview.current?.close()}>닫기</button>
          <a className="primary" href={image} download={'퇴사-버튼-' + run.ending + '.png'}>
            이미지 저장
          </a>
        </div>
      </dialog>
      <div className="share-notice" role="status">
        {notice}
        {manual && (
          <textarea
            aria-label="직접 복사할 내용"
            readOnly
            value={manual}
            onFocus={(e) => e.currentTarget.select()}
          />
        )}
      </div>
    </article>
  );
}

function PhoneStatus({ day }: { day: number }) {
  return (
    <div className="status" aria-hidden="true">
      <strong>{times[day]}</strong>
      <i />
      <div>
        <Signal size={15} />
        <Wifi size={15} />
        <BatteryFull size={21} />
      </div>
    </div>
  );
}

const team = ['김팀장', '박대리', '최주임', '신입사원'];
function Avatar({ name }: { name: string }) {
  return <span className={'face member-' + team.indexOf(name)} aria-hidden="true" />;
}
function Thread({ s, open }: { s: Run; open: (name: string) => void }) {
  const [name, first, last] = messages[s.day];
  return (
    <div className="thread" aria-live="polite">
      <div className="date">{days[s.day]}요일</div>
      <div className="incoming">
        <button className="avatar" aria-label={name + ' 프로필'} onClick={() => open(name)}>
          <Avatar name={name} />
        </button>
        <div>
          <strong>{name}</strong>
          <p>{first}</p>
          <div className="timed">
            <p>{last}</p>
            <time>{times[s.day]}</time>
          </div>
        </div>
      </div>
      {s.day === 14 && <small>김팀장님이 메시지를 입력 중입니다…</small>}
    </div>
  );
}

function Recap({ run: s, next }: { run: Run; next: () => void }) {
  const c = s.reply!;
  const rows = [
    ['증거', s.evidence, c.evidence ?? 0, '개'],
    ['기력', s.energy, c.energy, ''],
    ['내 편', s.allies, c.allies, '명'],
  ] as const;
  return (
    <section className="recap" aria-live="polite">
      <div className="recap-body">
        <div className="dayline">
          {days[s.day]}요일 · {times[s.day]}
        </div>
        <div className="sent">
          <CheckCheck size={15} /> 답장 전송 완료<p className="mine">{c.label}</p>
        </div>
        <div className="outcome">
          <b>답장 결과</b>
          <h2>{c.reaction}</h2>
          {rows.map(([label, value, delta, unit]) => (
            <div className="change" key={label}>
              <span>{label}</span>
              <strong>
                {delta !== 0 && <>{value - delta} → </>}
                {value}
                {unit}
              </strong>
              <em className={delta > 0 ? 'gain' : delta < 0 ? 'loss' : ''}>
                {delta > 0 ? '+' : ''}
                {delta || '유지'}
              </em>
            </div>
          ))}
        </div>
      </div>
      <button className="advance" onClick={next}>
        {s.day === 13
          ? '오후 6시 성과급 확인하기'
          : days[s.day + 1] === days[s.day]
            ? '다음 사건 확인하기'
            : days[s.day + 1] + '요일로 넘어가기'}
        <ArrowRight size={19} />
      </button>
    </section>
  );
}

export function App() {
  const { run: s, act } = useGame();
  const dialog = useRef<HTMLDialogElement>(null);
  const info = useRef<HTMLDialogElement>(null);
  const profiles = useRef<HTMLDialogElement>(null);
  const [member, setMember] = useState('');
  function openProfile(name: string) {
    setMember(name);
    profiles.current?.showModal();
  }
  const final = s.day === 14;
  const [intro, setIntro] = useState(true);
  useEffect(() => {
    if (!showGallery) metric({ kind: 'READY' });
  }, []);
  useEffect(() => {
    if (s.ending) metric({ kind: 'COMPLETE', resultCode: 'quit-' + s.ending });
  }, [s.ending]);
  if (showGallery) return <Gallery />;
  if (intro)
    return (
      <main className="stage intro">
        <div className="office" aria-hidden="true" />
        <Manual
          initial
          onClose={() => {
            metric({ kind: 'START' });
            setIntro(false);
          }}
        />
      </main>
    );
  return (
    <main className="stage">
      <div className="office" aria-hidden="true" />
      <div className="phone">
        <div className="screen">
          <PhoneStatus day={s.day} />
          {s.ending ? (
            <Result run={s} />
          ) : s.reply ? (
            <Recap run={s} next={() => act('next')} />
          ) : (
            <>
              <header>
                <div className="room">
                  <h1>기획팀 단체방</h1>
                  <span>{team.length + 1}</span>
                </div>
                <button
                  className="more guide-icon"
                  aria-label="게임 안내"
                  onClick={() => info.current?.showModal()}
                >
                  <BookOpen size={20} />
                </button>
                <button className="more" aria-label="팀원 프로필" onClick={() => openProfile('')}>
                  <Menu size={22} />
                </button>
              </header>
              <div className="pinned">
                <Megaphone size={16} />
                {final
                  ? '복지몰 포인트 500만 P 지급!'
                  : '금요일 오후 6시, 성과급 500만 원 지급 예정'}
              </div>
              <Thread open={openProfile} s={s} key={s.day} />
              <section className="tray">
                <div className="stats" aria-label="나의 상태" aria-live="polite">
                  <div>
                    <Wallet size={16} />
                    증거 <b>{s.evidence}개</b>
                  </div>
                  <div>
                    <Zap size={16} fill="currentColor" />
                    기력 <b>{s.energy}/6</b>
                  </div>
                  <div>
                    <Users size={16} />내 편 <b>{s.allies}명</b>
                  </div>
                </div>
                <div className="answers">
                  {final ? (
                    <button onClick={() => act('stay')}>
                      월요일 알람 맞추기 <span>회사에 남기</span>
                    </button>
                  ) : (
                    choices(s).map((c, i) => (
                      <button
                        key={s.day + '-' + i}
                        disabled={!available(s, c)}
                        onClick={() => act(i)}
                      >
                        <span>
                          {c.label}
                          <small>{changes(s, c)}</small>
                        </span>
                        <i>
                          <ArrowUp size={18} strokeWidth={2.8} />
                        </i>
                      </button>
                    ))
                  )}
                </div>
                <button className="quit" onClick={() => dialog.current?.showModal()}>
                  <LogOut size={18} />
                  퇴사하기
                </button>
              </section>
            </>
          )}
          <div className="home" aria-hidden="true" />
        </div>
      </div>
      <dialog className="paper profiles" ref={profiles} aria-label="팀원 프로필">
        <button
          aria-label="프로필 닫기"
          className="close"
          onClick={() => profiles.current?.close()}
        >
          <X size={20} />
        </button>
        {member ? (
          <>
            <Avatar name={member} />
            <h2>{member}</h2>
            <button className="list-link" onClick={() => setMember('')}>
              기획팀 전체 보기
            </button>
          </>
        ) : (
          <>
            <h2>기획팀 단체방</h2>
            {team.map((person) => (
              <button key={person} className="person" onClick={() => setMember(person)}>
                <Avatar name={person} />
                {person}
              </button>
            ))}
          </>
        )}
      </dialog>
      <dialog ref={info} className="guide" aria-label="게임 설명서">
        <Manual onClose={() => info.current?.close()} />
      </dialog>
      <dialog ref={dialog} className="paper" aria-labelledby="resign">
        <div className="eyebrow">WIBBLE CORP. &nbsp; / &nbsp; HR</div>
        <h2 id="resign">사직서</h2>
        <p>
          {days[s.day]}요일 {times[s.day]} 기준으로 퇴사합니다.
          <br />
          통장 잔액은 {s.cash}만 원입니다.
        </p>
        <small>
          {final ? '복지몰 포인트를 받았습니다.' : '지금 떠나면 성과급을 받지 못합니다.'}
        </small>
        <footer>
          <button onClick={() => dialog.current?.close()}>다시 생각하기</button>
          <button
            className="danger"
            onClick={() => {
              dialog.current?.close();
              act('quit');
            }}
          >
            사직서 제출
          </button>
        </footer>
      </dialog>
    </main>
  );
}
