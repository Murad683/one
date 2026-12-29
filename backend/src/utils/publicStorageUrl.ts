/**
 * Presigned storage links are opened by clients' browsers, and the provider's
 * host is shared with its other customers: when Google flags that host, Chrome
 * blocks our files too. With S3_PUBLIC_ENDPOINT set (our own host, which passes
 * requests to S3_ENDPOINT with the original Host header), links use it instead.
 *
 * Only the origin changes, never the path or query, so the signature stays
 * valid. Empty or invalid setting = the provider's link, as before.
 */
export const parsePublicEndpoint = (value: string | undefined): string | null => {
  const raw = (value || '').trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    const originOnly = url.pathname === '/' && !url.search && !url.hash && !url.username && !url.password;
    if (url.protocol === 'https:' && originOnly) return url.origin;
  } catch {
    // reported below
  }
  console.error('[Storage] S3_PUBLIC_ENDPOINT must look like https://host; ignoring it.');
  return null;
};

export const toPublicStorageUrl = (signedUrl: string, publicOrigin: string | null): string =>
  publicOrigin ? signedUrl.replace(/^https?:\/\/[^/?#]+/i, () => publicOrigin) : signedUrl;
