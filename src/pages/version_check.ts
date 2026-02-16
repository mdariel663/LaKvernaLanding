import { APPS, SITE } from '../config/constants';

export const GET = () => {
  const response = {
    apk_url: APPS.downloadUrl,
    version: APPS.version,
    release_note: APPS.releaseNote,
  };

  return new Response(JSON.stringify(response, null, 2), {
    headers: { 'Content-Type': 'application/json' },
  });
};
