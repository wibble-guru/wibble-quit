import { expect, it } from 'vitest';
import { choices, start, step, report, messages, days, times, available, type Run } from '@/engine';

it('15개 사건을 순서대로 제공하고 금요일 반전은 마지막에 나온다', () => {
  expect(messages).toHaveLength(15);
  expect(days).toEqual([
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
  ]);
  expect(times[14]).toBe('18:00');
  let s = start;
  for (let i = 0; i < 14; i++) {
    expect(choices(s).length).toBe(3);
    const c = choices(s).findIndex((c) => c.energy >= 0 && available(s, c));
    expect(c).toBeGreaterThanOrEqual(0);
    s = step(step(s, c), 'next');
    expect(s.day).toBe(i + 1);
  }
  expect(messages[14][2]).toContain('복지몰');
  expect(s.cash).toBe(20);
  expect(step(s, 'quit').cash).toBe(s.cash);
});
it('모든 사건 전에 퇴사할 수 있고 증거와 동료가 결과를 바꾼다', () => {
  let s = start;
  expect(step(s, 'quit').ending).toBe('flash');
  for (let i = 0; i < 14; i++) {
    const c = choices(s).findIndex((c) => c.energy >= 0 && available(s, c));
    s = step(step(s, c), 'next');
    expect(step(s, 'quit').ending).toBeDefined();
  }
  expect(step({ ...s, evidence: 0, allies: 0 }, 'quit').ending).toBe('paid');
  expect(step({ ...s, evidence: 0, allies: 3 }, 'quit').ending).toBe('together');
  expect(step({ ...s, evidence: 3 }, 'quit').ending).toBe('revolution');
  expect(step(s, 'stay').ending).toBeDefined();
});
it('모든 결말은 실제 선택 경로로 도달 가능하다', () => {
  const seen = new Set<string>(),
    endings = new Set<string>();
  function visit(s: Run) {
    if (s.ending) {
      endings.add(s.ending);
      expect(report(s).summary.length).toBeLessThanOrEqual(200);
      return;
    }
    if (s.reply) {
      visit(step(s, 'next'));
      return;
    }
    const key = [s.day, s.energy, s.allies, s.evidence, s.cash].join(',');
    if (seen.has(key)) return;
    seen.add(key);
    visit(step(s, 'quit'));
    if (s.day === 14) visit(step(s, 'stay'));
    choices(s).forEach((c, i) => {
      if (available(s, c)) visit(step(s, i));
    });
  }
  visit(start);
  expect(endings).toEqual(
    new Set([
      'flash',
      'early',
      'freedom',
      'midweek',
      'party',
      'late',
      'broke',
      'evidence',
      'walkout',
      'rest',
      'paid',
      'revolution',
      'together',
      'survivor',
      'monday',
    ]),
  );
});

it('내 편은 등장 동료 수를 넘지 않는다', () => {
  const s = { ...start, allies: 4 };
  const after = step(s, 1);
  expect(after.allies).toBe(4);
  expect(after.reply?.allies).toBe(0);
});

it('위블 결과에 최근 세 선택이 시간순으로 포함되고 200자를 넘지 않는다', () => {
  let s = start;
  for (let i = 0; i < 6; i++) {
    const index = choices(s).findIndex((c) => c.energy >= 0 && available(s, c));
    s = step(step(s, index), 'next');
  }
  const result = report(step(s, 'quit'));
  const last = s.history.slice(-3);
  expect(result.summary).toContain('최근 선택');
  for (const item of last) {
    expect(result.summary).toContain(item.label);
    expect(result.summary).toContain(times[item.day]);
  }
  expect(result.summary).not.toContain(s.history[0].label);
  expect(Array.from(result.summary).length).toBeLessThanOrEqual(200);
});

it('선택 없이 퇴사하면 빈 선택 이력을 설명한다', () => {
  const result = report(step(start, 'quit'));
  expect(result.summary).toContain('첫 답장 전에 퇴사했어요.');
  expect(result.summary).not.toContain('최근 선택');
});
