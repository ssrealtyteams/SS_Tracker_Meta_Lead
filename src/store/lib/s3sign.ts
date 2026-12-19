import crypto from 'node:crypto';

const hmac = (key: crypto.BinaryLike, data: string) => crypto.createHmac('sha256', key).update(data).digest();
const hex = (s: string) => crypto.createHash('sha256').update(s).digest('hex');
const enc = (s: string) => encodeURIComponent(s).replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase());

/** AWS Signature V4 presigned GET URL (works for S3, Cloudflare R2, Supabase S3 etc.). */
export function presignGetUrl(o: { host: string; path: string; region: string; accessKeyId: string; secretAccessKey: string; expiresSec: number; now?: Date; scheme?: string; extraQuery?: Record<string, string> }): string {
  const now = o.now ?? new Date();
  const amz = now.toISOString().replace(/[:-]|\.\d{3}/g, ''); // 20130524T000000Z
  const date = amz.slice(0, 8);
  const scope = `${date}/${o.region}/s3/aws4_request`;
  const q: Record<string, string> = {
    'X-Amz-Algorithm': 'AWS4-HMAC-SHA256', 'X-Amz-Credential': `${o.accessKeyId}/${scope}`, 'X-Amz-Date': amz,
    'X-Amz-Expires': String(o.expiresSec), 'X-Amz-SignedHeaders': 'host', ...(o.extraQuery ?? {}),
  };
  const query = Object.keys(q).sort().map((k) => `${enc(k)}=${enc(q[k])}`).join('&');
  const canonicalPath = o.path.split('/').map(enc).join('/');
  const canonical = ['GET', canonicalPath, query, `host:${o.host}\n`, 'host', 'UNSIGNED-PAYLOAD'].join('\n');
  const toSign = ['AWS4-HMAC-SHA256', amz, scope, hex(canonical)].join('\n');
  const kDate = hmac('AWS4' + o.secretAccessKey, date), kRegion = hmac(kDate, o.region), kService = hmac(kRegion, 's3'), kSigning = hmac(kService, 'aws4_request');
  const signature = crypto.createHmac('sha256', kSigning).update(toSign).digest('hex');
  return `${o.scheme ?? 'https'}://${o.host}${canonicalPath}?${query}&X-Amz-Signature=${signature}`;
}

/** Short-lived signed URL for a private object, using STORAGE_* env vars (path-style; R2/S3-compatible). */
export function signedUrlForKey(key: string, filename?: string): string | null {
  const endpoint = process.env.STORAGE_ENDPOINT, bucket = process.env.STORAGE_BUCKET;
  const accessKeyId = process.env.STORAGE_ACCESS_KEY_ID, secretAccessKey = process.env.STORAGE_SECRET_ACCESS_KEY;
  if (!endpoint || !bucket || !accessKeyId || !secretAccessKey) return null;
  const u = new URL(endpoint);
  const name = filename ?? key.split('/').pop() ?? 'download';
  return presignGetUrl({
    host: u.host, scheme: u.protocol.replace(':', ''), path: `/${bucket}/${key}`, region: process.env.STORAGE_REGION || 'auto',
    accessKeyId, secretAccessKey, expiresSec: Number(process.env.STORAGE_URL_TTL_SEC || 300),
    extraQuery: { 'response-content-disposition': `attachment; filename="${name.replace(/"/g, '')}"` },
  });
}
