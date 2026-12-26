import { expect, it, vi } from 'vitest';
import { shareResult, site } from '@/shareResult';
it('기기 공유와 링크 복사는 서로 다른 유입 코드를 사용한다', async () => {
  const share = vi.fn(),
    writeText = vi.fn();
  const device = { share, clipboard: { writeText } };
  const sent = await shareResult('결과', false, device);
  const copied = await shareResult('결과', true, device);
  expect(sent?.kind).toBe('SHARE');
  expect(copied?.kind).toBe('COPY');
  expect(sent?.refCode).not.toBe(copied?.refCode);
  expect(share).toHaveBeenCalledExactlyOnceWith({
    text: '결과',
    url: site + '/t/quit?via=' + sent?.refCode,
  });
  expect(writeText).toHaveBeenCalledExactlyOnceWith(site + '/t/quit?via=' + copied?.refCode);
});
it('취소하면 복사나 전송을 하지 않는다', async () => {
  const writeText = vi.fn();
  expect(
    await shareResult('결과', false, {
      share: vi.fn().mockRejectedValue(new DOMException('취소', 'AbortError')),
      clipboard: { writeText },
    }),
  ).toBeNull();
  expect(writeText).not.toHaveBeenCalled();
});
it('기기 공유가 없으면 결과를 함께 복사하고 복사도 막혀 있으면 직접 선택하게 한다', async () => {
  const writeText = vi.fn();
  const result = await shareResult('결과', false, { clipboard: { writeText } });
  expect(writeText).toHaveBeenCalledWith('결과\n' + site + '/t/quit?via=' + result?.refCode);
  expect(await shareResult('결과', true, {})).toMatchObject({
    kind: null,
    manual: site + '/t/quit',
  });
});
