export const endings = {
  flash: ['출근 3분 만에 전설', '김팀장이 처음으로 직접 엑셀을 열었습니다.'],
  evidence: [
    '기록은 거짓말하지 않는다',
    '퇴사 면담에 원본 파일을 제출했습니다. 기획안의 작성자가 밝혀졌습니다.',
  ],
  walkout: ['단체 퇴사 챌린지', '함께 나선 동료들이 단체방 이름을 이직 준비방으로 바꿨습니다.'],
  broke: [
    '통장과 함께 퇴사',
    '잔고를 확인하고 도시락을 싸기 시작했습니다. 내일은 좀 더 여유롭기를.',
  ],
  early: [
    '월요일에 퇴근합니다',
    '이번 주 일정표를 만들기 전에 사직서를 냈습니다. 일정표는 비어 있습니다.',
  ],
  midweek: ['수요일의 탈출', '월급보다 먼저 자존심 잔액을 확인했습니다.'],
  late: ['금요일 한 시간 전', '포인트는 포기했습니다. 주말 알람도 함께요.'],
  party: [
    '커피 한 잔의 송별회',
    '최주임이 회사 건너편에서 커피를 샀습니다. 이번에는 업무 이야기를 하지 않았습니다.',
  ],
  freedom: ['성과급보다 비싼 내 시간', '내일 아침은 알람 없이 일어나기로 했습니다.'],
  paid: ['복지몰의 주인', '포인트로 회사는 살 수 없었습니다. 후기에는 별점 한 개를 남겼습니다.'],
  revolution: [
    '사내 혁명가',
    '작성 기록과 야근 지시를 공개했습니다. 직원들이 각자의 기록도 꺼내기 시작했습니다.',
  ],
  together: ['송별회 예약 완료', '동료가 사직서를 함께 냈습니다. 송별회 장소는 회사 건너편입니다.'],
  survivor: ['회사에서 사랑받는 인재', '포인트를 받은 당신에게 주말 출근 공지가 도착했습니다.'],
  monday: ['월요일의 나에게 맡긴다', '일단 누웠습니다. 미래의 나야, 잘 부탁해.'],
  rest: [
    '오늘은 알람을 껐습니다',
    '기력이 바닥나 연차를 썼습니다. 업무 알림도 잠시 꺼 두었습니다.',
  ],
} as const;
export type Ending = keyof typeof endings;
export type Choice = {
  label: string;
  reaction: string;
  energy: number;
  cash: number;
  allies: number;
  evidence?: number;
};
export type Run = {
  day: number;
  cash: number;
  energy: number;
  allies: number;
  evidence: number;
  reply?: Choice;
  ending?: Ending;
  lastReply?: string;
  history: { day: number; label: string; reaction: string }[];
};
export const start: Run = { day: 0, cash: 30, energy: 6, allies: 0, evidence: 0, history: [] };
export const days = [
  '월',
  '월',
  '월',
  '화',
  '화',
  '화',
  '수',
  '수',
  '수',
  '목',
  '목',
  '목',
  '금',
  '금',
  '금',
];
export const times = [
  '09:03',
  '11:20',
  '17:40',
  '09:30',
  '13:10',
  '17:57',
  '09:00',
  '12:30',
  '16:15',
  '09:10',
  '14:00',
  '18:10',
  '09:30',
  '17:30',
  '18:00',
];
export const messages = [
  [
    '김팀장',
    '지난주에 네가 만든 기획안, 대표님이 좋아하시더라 ㅎㅎ',
    '발표는 내가 했으니까 내 이름으로 제출했어.',
  ],
  [
    '신입사원',
    '선배님, 발표 자료에서 선배님 이름이 빠진 것 같아요.',
    '원본 파일에 작성 시간이 남아 있네요?',
  ],
  ['김팀장', '대표님이 후속 기획도 기대하신대.', '초안은 내일 아침까지 부탁해!'],
  [
    '박대리',
    '어제 팀장님 발표 정말 멋지지 않았어요?',
    '회의록에도 팀장님 아이디어라고 적어 둘게요.',
  ],
  ['최주임', '점심 같이 먹을래? 오늘은 진짜 밥만 먹자.', '팀장님한테는 외근이라고 해 놨어.'],
  [
    '박대리',
    '저 오늘 데이트가 있어서요. 업무 조금만 대신해 주실래요?',
    '조금만_부탁드려요.xlsx · 384MB',
  ],
  ['신입사원', '선배님! 첫 월급으로 260만 원 받았어요!', '3년 차인 선배님은 훨씬 많이 받으시죠?'],
  [
    '김팀장',
    '급여 얘기는 서로 안 하는 게 매너야.',
    '그리고 인사팀에 물어본 거 나한테 다 들어와 ㅎㅎ',
  ],
  [
    '최주임',
    '야근 신청서 봤는데 지난달 시간이 절반만 적혀 있어.',
    '승인된 기록 캡처는 내가 보내 줄 수 있어.',
  ],
  [
    '최주임',
    '들었어? 전 직원 성과급 500만 원이래.',
    '금요일까지 재직해야 한대. 딱 하루만 버텨 보자.',
  ],
  ['박대리', '기획안 수정 기록이 필요하대서 파일 이름 좀 바꿨어요.', '최종_진짜최종_팀장님꺼.pptx'],
  [
    '신입사원',
    '선배님, 내일 발표 자료 제가 같이 볼까요?',
    '월요일에 알려 주신 백업 기능 연습도 했어요.',
  ],
  [
    '김팀장',
    '대표님 발표 자료, 주말에 조금만 수정해 줄 수 있지?',
    '그리고 월요일 기획안 원본은 굳이 안 보내도 돼 ㅎㅎ',
  ],
  ['최주임', '6시까지 30분 남았다. 사직서는 준비했어?', '혹시 모를까 봐 나도 양식 두 장 인쇄했어.'],
  [
    '김팀장',
    '축하해요! 약속한 성과급 500만 원 지급 완료!',
    '사내 복지몰 포인트 500만 P입니다. 유효기간은 30일이에요 ㅎㅎ',
  ],
];
const o = (
  label: string,
  reaction: string,
  energy = 0,
  allies = 0,
  evidence = 0,
  cash = 0,
): Choice => ({ label, reaction, energy, allies, evidence, cash });
const options: Choice[][] = [
  [
    o('아… 네, 알겠습니다.', '속마음 · 제 이름은 파일 속성에만 있겠네요.', -1),
    o('제 이름도 넣어 주세요.', '김팀장 · 다음부터는 같이 만들었다고 할게 ㅎㅎ', 0, 1),
    o('원본 파일은 제가 보관할게요.', '기획안 원본과 작성 기록을 챙겼습니다.', 0, 0, 1),
  ],
  [
    o('알려 줘서 고마워요.', '신입사원이 백업 기능을 메모합니다.', 0, 1),
    o('원본 기록을 저장해 둘게요.', '작성 시간이 보이는 파일을 챙겼습니다.', 0, 0, 1),
    o('모른 척해 주세요.', '속마음 · 내 아이디어만 사내 미아가 됐다.'),
  ],
  [
    o('오늘 야근하겠습니다.', '달력에서 저녁 약속이 조용히 사라졌습니다.', -1, 0, 0, 5),
    o('내일 오전에 시작할게요.', '김팀장 · 알았어. 대신 오전 8시까지.', 0),
    o('야근 지시를 기록해 둘게요.', '메시지를 캡처했습니다.', 0, 0, 1),
  ],
  [
    o('네, 정말 멋지셨어요.', '속마음 · 제 키보드도 박수 치고 있네요.', -1),
    o('제가 만든 초안도 첨부할게요.', '회의록에 원본 링크가 남았습니다.', 0, 0, 1),
    o('같이 만든 자료라고 적어 주세요.', '박대리가 잠시 머뭇거리다 수정합니다.', 0, 1),
  ],
  [
    o('좋아요. 천천히 먹어요.', '밥을 먹으며 잠깐 숨을 돌렸습니다.', 1, 1, 0, -10),
    o('자리에서 먹을게요.', '식은 삼각김밥이 오늘의 동료입니다.', 0),
    o('커피만 같이 마셔요.', '최주임 · 커피값은 내가 낼게.', 1, 1),
  ],
  [
    o('이번만 해드릴게요.', '속마음 · 이 파일은 조금이 아닌데요.', -1, 1),
    o('저도 약속이 있어요.', '나 자신과의 약속도 약속입니다.', 0),
    o('남자친구분도 엑셀 하세요?', '박대리가 읽고 한참 답이 없습니다.', 0),
  ],
  [
    o('그럼요. 열심히 해요.', '속마음 · 나도 첫 월급 받고 싶다.', -1, 1),
    o('잠깐만요. 얼마라고요?', '신입사원이 급히 명세서를 접습니다.'),
    o('인사팀 번호 좀 알려줘요.', '인사팀 · 급여 문의는 다음 달에 부탁드립니다.'),
  ],
  [
    o('알겠습니다.', '속마음 · 비밀인 건 제 연봉뿐인가 봐요.', -1),
    o('확인할 권리는 있잖아요.', '김팀장이 물음표만 세 개 남겼습니다.'),
    o('대화 내용을 저장합니다.', '급여 문의를 막은 메시지를 캡처했습니다.', 0, 0, 1),
  ],
  [
    o('캡처 보내 줘. 고마워.', '야근 승인 기록을 보관했습니다.', 0, 1, 1),
    o('그냥 넘어갈게.', '최주임이 말없이 어깨를 두드립니다.', -1),
    o('같이 인사팀에 물어보자.', '최주임 · 혼자 가는 것보다 낫지.', 0, 1),
  ],
  [
    o('하루만 같이 버티자.', '최주임이 조용히 커피를 놓고 갑니다.', 1, 1),
    o('원본 파일을 백업할게.', '기획안 작성 기록을 개인 보관함에 저장했습니다.', 0, 0, 1),
    o('사직서 양식 보내 줘.', '최주임 · 내 것도 같이 출력했어.'),
  ],
  [
    o('네, 그 이름으로 둘게요.', '속마음 · 파일도 팀장님 것이 됐네요.', -1),
    o('작성자 이름을 복구할게요.', '버전 기록이 남아 있습니다.', 0, 0, 1),
    o('회의록에 원본을 남길게요.', '박대리가 링크를 지우지 못했습니다.', 0, 0, 1),
  ],
  [
    o('같이 확인해 줘요.', '신입과 함께 자료를 정리했습니다.', 1, 1),
    o('백업본부터 확인해요.', '신입이 자료를 찾아 전달했습니다.', 0, 1, 1),
    o('오늘은 여기까지 해요.', '신입 · 내일 아침에 다시 봐요.', 1),
  ],
  [
    o('네, 주말에 할게요.', '속마음 · 제 주말은 팀장님 공유 캘린더인가요?', -1),
    o('월요일에 진행하겠습니다.', '김팀장이 메시지에 물음표를 남겼습니다.'),
    o('원본도 함께 보내겠습니다.', '기획안 원본과 작성 기록을 전달했습니다.', 0, 0, 1),
  ],
  [
    o('같이 나갈 준비하자.', '최주임이 사직서 한 장을 건넵니다.', 0, 1),
    o('마지막으로 자료를 정리할게.', '모아 둔 기록을 한 폴더에 넣었습니다.', 0, 0, 1),
    o('일단 6시까지 기다릴게.', '시계 초침이 평소보다 크게 들립니다.', 1),
  ],
];
export function choices(s: Run) {
  return options[s.day] ?? [];
}
export function available(s: Run, c: Choice) {
  return s.allies + c.allies >= 0 && s.cash + c.cash >= 0;
}
export type Action = 'quit' | 'stay' | 'next' | number;
export function step(s: Run, action: Action): Run {
  if (s.ending) return s;
  if (s.reply) {
    if (action !== 'next') return s;
    return { ...s, reply: undefined, day: s.day + 1 };
  }
  if (action === 'quit') {
    let ending: Ending;
    if (s.day === 0) ending = 'flash';
    else if (s.day === 14)
      ending = s.evidence >= 3 ? 'revolution' : s.allies >= 3 ? 'together' : 'paid';
    else if (s.allies >= 4) ending = 'walkout';
    else if (s.evidence >= 3) ending = 'evidence';
    else if (s.cash <= 20) ending = 'broke';
    else if (s.day < 3) ending = 'early';
    else if (s.day < 6) ending = 'freedom';
    else if (s.day < 9) ending = 'midweek';
    else if (s.day >= 12) ending = 'late';
    else ending = 'party';
    return { ...s, ending };
  }
  if (action === 'stay' && s.day === 14)
    return { ...s, ending: s.energy >= 3 ? 'survivor' : 'monday' };
  if (typeof action !== 'number') return s;
  const c = choices(s)[action];
  if (!c || !available(s, c)) return s;
  const energy = Math.min(6, Math.max(0, s.energy + c.energy));
  return {
    ...s,
    energy,
    cash: s.cash + c.cash,
    allies: Math.min(4, s.allies + c.allies),
    evidence: s.evidence + (c.evidence ?? 0),
    lastReply: c.label,
    history: [...s.history, { day: s.day, label: c.label, reaction: c.reaction }],
    reply: { ...c, energy: energy - s.energy, allies: Math.min(4, s.allies + c.allies) - s.allies },
    ending: energy === 0 ? 'rest' : undefined,
  };
}
export function report(s: Run) {
  if (!s.ending) throw Error('아직 진행 중입니다.');
  const [title, caption] = endings[s.ending];
  const intro = ['survivor', 'monday'].includes(s.ending)
    ? '재직 증명서'
    : s.ending === 'rest'
      ? '연차 신청서'
      : '퇴사 증명서';
  const stats =
    days[s.day] +
    '요일 ' +
    times[s.day] +
    ' · 기력 ' +
    s.energy +
    '/6 · 내 편 ' +
    s.allies +
    '명 · 증거 ' +
    s.evidence +
    '개';
  const recent = s.history.slice(-3);
  const selection = recent.length
    ? '\n\n최근 선택\n' +
      recent.map((item) => days[item.day] + ' ' + times[item.day] + ' · ' + item.label).join('\n')
    : '\n\n첫 답장 전에 퇴사했어요.';
  const prefix = stats + '\n';
  const limit = 200 - Array.from(prefix + selection).length;
  const story = Array.from(caption);
  const safeCaption =
    story.length <= limit ? caption : story.slice(0, Math.max(0, limit - 1)).join('') + '…';
  return {
    title,
    intro,
    summary: prefix + safeCaption + selection,
    emoji: '💼',
  };
}
