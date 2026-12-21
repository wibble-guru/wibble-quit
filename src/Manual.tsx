import { useState, useRef } from 'preact/hooks';
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  CalendarDays,
  Coffee,
  FolderOpen,
  LogOut,
  MessageCircle,
  Monitor,
  Plane,
  Terminal,
  X,
  Minus,
  Square,
  Paperclip,
  Zap,
  RefreshCw,
} from 'lucide-preact';

const names = [
  '레트로 업무창',
  '사원증',
  '금요일행 탑승권',
  '카페 영수증',
  '업무 수첩',
  '팀장님의 메시지',
  '사내 터미널',
  '오피스 매거진',
  '탁상 달력',
  '인사팀 서류철',
];
const styles = [
  'retro',
  'badge',
  'pass',
  'receipt',
  'memo',
  'talk',
  'console',
  'cover',
  'calendar',
  'folder',
];
const query = new URLSearchParams(location.search);
const preview = import.meta.env.DEV && window.self === window.top;
export const showGallery = preview && query.has('designs');
const chosen = Number(query.get('design')) - 1;
const selected = preview && styles[chosen] ? chosen : 1;
const rules = [
  [MessageCircle, '하루에 세 번의 사건', '답장에 따라 기력, 증거, 내 편이 달라져요.'],
  [
    Banknote,
    '금요일 오후 6시, 성과급 500만 원',
    '금요일까지 재직해야 받아요. 기력이 0이 되면 게임이 끝나요.',
  ],
  [
    LogOut,
    '퇴사할 타이밍은 내 마음대로',
    '매일 답장 전에 퇴사할 수 있어요. 성과급을 받고 회사에 남아도 돼요.',
  ],
] as const;
const num = (n: number) => String(n).padStart(2, '0');

function Banner({ design }: { design: string }) {
  switch (design) {
    case 'retro':
      return (
        <>
          <div className="windowBar">
            <Monitor size={16} />
            WIBBLE.EXE
            <span>
              <Minus />
              <Square />
              <X />
            </span>
          </div>
          <div className="landscape" />
        </>
      );
    case 'badge':
      return (
        <>
          <div className="slot" />
          <div className="brand">
            <BadgeCheck /> WIBBLE <span>기획팀 / 신입 사원</span>
          </div>
          <div className="portrait" />
        </>
      );
    case 'pass':
      return (
        <>
          <div className="brand">
            <Plane /> WIBBLE AIR<span>BOARDING PASS</span>
          </div>
          <div className="route">
            MON <span>✈</span> FRI
          </div>
        </>
      );
    case 'receipt':
      return (
        <>
          <Coffee size={36} />
          <div className="mono">WIBBLE COFFEE</div>
          <div className="brand">
            주문번호 0903<span>TAKE OUT</span>
          </div>
        </>
      );
    case 'memo':
      return (
        <>
          <div className="tape" />
          <div className="brand">
            <Paperclip /> 월요일 할 일<span>09:03 AM</span>
          </div>
        </>
      );
    case 'talk':
      return (
        <div className="brand">
          <div className="portrait" />
          김팀장<span>기획팀 단체방 · 09:03</span>
        </div>
      );
    case 'console':
      return (
        <div className="brand">
          <Terminal /> WIBBLE OS<span>● ONLINE</span>
        </div>
      );
    case 'cover':
      return (
        <>
          <div className="brand">
            OFFICE LIFE<span>VOL. 05</span>
          </div>
          <div className="landscape" />
        </>
      );
    case 'calendar':
      return (
        <>
          <div className="brand">
            <CalendarDays /> 이번 주 일정<span>월요일 09:03</span>
          </div>
          <div className="weekdays">
            {['월', '화', '수', '목', '금'].map((d) => (
              <b key={d}>{d}</b>
            ))}
          </div>
        </>
      );
    default:
      return (
        <>
          <div className="brand">
            <FolderOpen /> 위블 인사팀<span>문서 제 05호</span>
          </div>
          <div className="stamp">사내 한정</div>
        </>
      );
  }
}

type Props = { onClose?: () => void; initial?: boolean; index?: number };
export function Manual({ onClose, initial = false, index = selected }: Props) {
  const design = styles[index];
  const card = useRef<HTMLDivElement>(null);
  const [back, setBack] = useState(false);
  const isBadge = design === 'badge';
  const [leaving, setLeaving] = useState(false);
  function flip() {
    setBack(!back);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      card.current?.animate(
        [
          { transform: 'perspective(950px) rotateY(-84deg)' },
          { transform: 'perspective(950px) rotateY(0deg)' },
        ],
        { duration: 280, easing: 'ease-out' },
      );
  }
  function enter() {
    if (!isBadge || !initial || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onClose?.();
      return;
    }
    setLeaving(true);
    const animation = card.current?.animate(
      [{ transform: 'translateY(0)' }, { transform: 'translateY(70vh)', opacity: 0 }],
      { duration: 310, easing: 'ease-in', fill: 'forwards' },
    );
    if (animation) animation.onfinish = () => onClose?.();
    else onClose?.();
  }
  const details = [
    '기력은 5로 시작하고 최대 6까지 회복돼요. 동료를 도우면 나중에 도움을 받을 수도 있어요.',
    '금요일 18시까지 기력을 남겨야 성과급을 확인할 수 있어요.',
    '사직서를 제출하기 전까지는 취소할 수 있어요. 퇴사 시점과 내 편의 수에 따라 결말이 달라져요.',
  ];
  return (
    <div className={isBadge ? 'carrier' : 'unboxed'} ref={card}>
      <article className={'manual ' + design + (back ? ' reverse' : '')}>
        <Banner design={design} />
        <div className="heading">
          <h1>{back ? '근무 안내' : '퇴사 버튼'}</h1>
          {isBadge && <div className="staff-id">ID WB-0903</div>}
          <strong>{back ? '출근 전 알아둘 세 가지' : '금요일까지 버틸까, 오늘 그만둘까?'}</strong>
          <p>
            {back
              ? '답장 아래의 숫자는 선택하면 달라지는 수치예요.'
              : '팀 단톡방에서 답장을 고르며 한 주를 보내고, 언제 퇴사할지 결정하세요.'}
          </p>
        </div>
        <ol>
          {rules.map(([Icon, title, body], i) => (
            <li key={title}>
              <div className="mark">
                {['console', 'cover', 'folder', 'receipt'].includes(design) ? (
                  num(i + 1)
                ) : (
                  <Icon size={18} />
                )}
              </div>
              <div>
                <b>{title}</b>
                <p>{back ? details[i] : body}</p>
              </div>
            </li>
          ))}
        </ol>
        {design === 'pass' && (
          <div className="stub">
            GATE 05 <span>FRI · 18:00</span>
          </div>
        )}
        {design === 'receipt' && <div className="barcode" />}
        {isBadge && (
          <div className="badge-tools">
            <div className="barcode" />
            <button className="flip" disabled={leaving} onClick={flip}>
              <RefreshCw size={14} />
              {back ? '앞면 보기' : '뒷면 안내'}
            </button>
          </div>
        )}
        {design === 'console' && (
          <div className="prompt">
            <Zap size={14} /> ENERGY 5/6 ▮▮▮▮▮▯
          </div>
        )}
        <button className="begin" disabled={leaving} onClick={enter}>
          {initial ? '출근하기' : '대화방으로 돌아가기'}
          <ArrowRight size={18} />
        </button>
      </article>
    </div>
  );
}
export function Gallery() {
  return (
    <main className="stage gallery">
      <div className="catalog">
        <div className="mast">WIBBLE / 퇴사 버튼</div>
        <h1>게임 설명서 시안</h1>
        <p>시안을 선택하면 실제 배경에서 플레이할 수 있어요.</p>
        <div className="samples">
          {names.map((name, i) => (
            <a key={name} href={'?design=' + (i + 1)}>
              <div className="thumb" inert>
                <Manual index={i} initial />
              </div>
              <div className="caption">
                <span>{num(i + 1)}</span>
                {name}
                <ArrowRight size={18} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
