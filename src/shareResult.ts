type Device = {
  share?: (data: ShareData) => Promise<void>;
  clipboard?: Pick<Clipboard, 'writeText'>;
};

export const site = 'https://www.wibble.guru';
const testLink = site + '/t/quit';

export async function shareResult(text: string, linkOnly: boolean, device: Device = navigator) {
  const refCode = globalThis.crypto?.randomUUID?.();
  const url = refCode ? testLink + '?via=' + refCode : testLink;
  if (!linkOnly && device.share) {
    try {
      await device.share({ text, url });
      return { kind: 'SHARE', refCode, notice: '결과를 공유했어요.' } as const;
    } catch (error) {
      if ((error as Error)?.name === 'AbortError') return null;
    }
  }
  const payload = (link: string) => (linkOnly ? link : text + '\n' + link);
  try {
    if (!device.clipboard) throw Error('클립보드를 사용할 수 없어요.');
    await device.clipboard.writeText(payload(url));
    return {
      kind: 'COPY',
      refCode,
      notice: linkOnly ? '테스트 링크를 복사했어요.' : '결과와 테스트 링크를 복사했어요.',
    } as const;
  } catch {
    return {
      kind: null,
      notice: '아래 내용을 직접 복사해 주세요.',
      manual: payload(testLink),
    } as const;
  }
}
