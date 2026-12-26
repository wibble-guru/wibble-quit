import { days, endings, report, times, type Run } from './engine';

export async function resultCard(run: Run) {
  const { title, intro } = report(run);
  await document.fonts.ready;
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const context = canvas.getContext('2d');
  if (!context) throw Error('이미지를 만들 수 없어요.');
  const ctx = context;
  const navy = '#183c72';
  const ink = '#1d2d46';
  const font = getComputedStyle(document.body).fontFamily;
  function box(x: number, y: number, w: number, h: number, color: string, radius = 0) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.fill();
  }
  function label(value: string, x: number, y: number, size: number, color: string, maxWidth = 900) {
    ctx.font = 'bold ' + size + 'px ' + font;
    ctx.fillStyle = color;
    ctx.fillText(value, x, y, maxWidth);
  }
  box(0, 0, 1080, 1350, '#f9f7ef');
  box(0, 0, 1080, 194, navy);
  box(78, 50, 94, 94, '#ffdd6e', 20);
  label('W', 95, 120, 63, navy);
  label('WIBBLE OFFICE', 205, 90, 38, 'white');
  label('인사 기록 보관함', 205, 136, 28, '#c5d6f3');
  label('NO. 0903', 825, 114, 34, '#c5d6f3');
  label(intro, 80, 307, 40, navy);
  label(title, 76, 423, 79, ink, 920);
  label(
    days[run.day] + '요일  ·  ' + times[run.day] + '      사건 ' + (run.day + 1) + ' / 15',
    80,
    508,
    35,
    '#536886',
  );
  box(75, 585, 930, 226, '#e5edf7', 32);
  ctx.textAlign = 'center';
  const stats = [
    [run.evidence + '개', '모은 증거'],
    [run.allies + '명', '내 편'],
    [run.energy + '/6', '남은 기력'],
  ];
  stats.forEach(([value, key], i) => {
    if (i) box(75 + i * 310, 641, 2, 114, '#bdcde0');
    label(value, 230 + i * 310, 694, 65, navy);
    label(key, 230 + i * 310, 758, 32, '#536886');
  });
  ctx.textAlign = 'left';
  label('AFTER STORY    /    퇴사 후일담', 80, 923, 33, navy);
  const caption = endings[run.ending!][1];
  let line = '',
    y = 1010;
  ctx.font = 'bold 44px ' + font;
  for (const word of caption.split(' ')) {
    const next = line ? line + ' ' + word : word;
    if (ctx.measureText(next).width > 920) {
      label(line, 80, y, 44, ink, 920);
      line = word;
      y += 65;
    } else line = next;
  }
  label(line, 80, y, 44, ink, 920);
  box(80, 1204, 920, 3, '#bdcde0');
  label('퇴사 버튼', 80, 1285, 36, navy);
  ctx.textAlign = 'right';
  label('www.wibble.guru', 1000, 1285, 32, '#536886');
  return canvas.toDataURL('image/png');
}
