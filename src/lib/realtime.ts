import crypto from 'node:crypto';

export async function triggerRealtime(event = 'data-updated', payload: Record<string, unknown> = {}) {
  const appId = process.env.PUSHER_APP_ID;
  const key = process.env.PUSHER_APP_KEY;
  const secret = process.env.PUSHER_APP_SECRET;
  const cluster = process.env.PUSHER_APP_CLUSTER;
  if (!appId || !key || !secret || !cluster) return;

  const body = JSON.stringify({ name: event, channels: ['nyatet-uang-public'], data: JSON.stringify(payload) });
  const params = `auth_key=${encodeURIComponent(key)}&auth_timestamp=${Math.floor(Date.now() / 1000)}&auth_version=1.0&body_md5=${crypto.createHash('md5').update(body).digest('hex')}`;
  const authSignature = crypto.createHmac('sha256', secret).update(`POST\n/apps/${appId}/events\n${params}`).digest('hex');
  await fetch(`https://api-${cluster}.pusher.com/apps/${appId}/events?${params}&auth_signature=${authSignature}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body,
  });
}
