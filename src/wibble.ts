import { site } from './shareResult';
import { defineWibbleGame } from '@wibble-guru/boilerplate';

/** 위블 사이트 연동 설정. slug는 vite.config.ts의 wibble({ slug })와 같아야 한다 */
export const game = defineWibbleGame({
  slug: 'quit',
  defaultTheme: 'default',
  env: import.meta.env,
});

export function metric(
  detail:
    | { kind: 'READY' | 'START' }
    | { kind: 'COMPLETE'; resultCode: string }
    | { kind: 'COPY' | 'SHARE'; refCode?: string },
) {
  if (window.parent !== window)
    window.parent.postMessage({ type: 'wibble:metric', ...detail }, site);
}
