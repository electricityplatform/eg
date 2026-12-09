// Supabase Edge Function: upload-group-images
// بتستلم صور من المدير وتعمل بيها commit واحد على GitHub في group-img/{brand}/{part}/{slug}.webp
// الأسرار المطلوبة (Edge Function secrets):
//   GITHUB_TOKEN  = Fine-grained token على مستودع المشروع بس، صلاحية Contents: Read and write
//   GITHUB_REPO   = owner/repo   (مثال: myname/eg)
//   GITHUB_BRANCH = main         (اختياري)
// SUPABASE_URL و SUPABASE_SERVICE_ROLE_KEY بيتحطوا أوتوماتيك.
import { createClient } from 'npm:@supabase/supabase-js@2';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const ADMIN_ROLES = ['أدمن', 'admin', 'مدير', 'head', 'manager'];
const MAX_FILES = 15;
const MAX_BYTES = 150 * 1024;

const json = (o: unknown, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

// لازم يطابق giSlug في group-images.js
function slug(name: string) {
  return String(name ?? '').normalize('NFC').trim().toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}]+/gu, '-').replace(/^-+|-+$/g, '').slice(0, 80);
}

const GH = 'https://api.github.com';
async function gh(path: string, init: RequestInit = {}) {
  const r = await fetch(GH + path, {
    ...init,
    headers: {
      Authorization: `Bearer ${Deno.env.get('GITHUB_TOKEN')}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'Content-Type': 'application/json',
      'User-Agent': '3s-upload',
    },
  });
  const body = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(body.message || `GitHub ${r.status}`), { status: r.status });
  return body;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ ok: false, error: 'method' }, 405);

  try {
    const { user_id, files } = await req.json();

    // 1) التأكد إن اللي بيرفع مدير (نفس طريقة الواجهة: get_personal_profile)
    const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { data: prof, error: pe } = await sb.rpc('get_personal_profile', { p_user_id: user_id });
    const role = String(prof?.user_role ?? '').trim();
    if (pe || !prof || prof.success === false || !ADMIN_ROLES.includes(role)) {
      return json({ ok: false, error: 'غير مسموح' }, 403);
    }

    // 2) فحص الصور
    if (!Array.isArray(files) || files.length === 0 || files.length > MAX_FILES) {
      return json({ ok: false, error: `من 1 إلى ${MAX_FILES} صورة في الطلب` }, 400);
    }
    const entries: { path: string; b64: string }[] = [];
    const seen = new Set<string>();
    for (const f of files) {
      const brand = String(f.brand ?? ''), part = String(f.part ?? '');
      if (!/^[a-z0-9_]{1,40}$/.test(brand) || !/^[a-z0-9_]{1,60}$/.test(part)) {
        return json({ ok: false, error: 'ماركة/قطعة غير صالحة' }, 400);
      }
      const s = slug(f.name);
      if (!s) return json({ ok: false, error: 'اسم مجموعة غير صالح' }, 400);
      const bytes = Uint8Array.from(atob(String(f.data ?? '')), (c) => c.charCodeAt(0));
      const isWebp = bytes.length > 12 && String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF' &&
        String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP';
      if (!isWebp) return json({ ok: false, error: 'الصورة لازم تكون WebP' }, 400);
      if (bytes.length > MAX_BYTES) return json({ ok: false, error: 'الصورة أكبر من 150 كيلو' }, 400);
      const path = `group-img/${brand}/${part}/${s}.webp`;
      if (seen.has(path)) continue;
      seen.add(path);
      entries.push({ path, b64: f.data });
    }

    // 3) commit واحد لكل الصور
    const repo = Deno.env.get('GITHUB_REPO')!;
    const branch = Deno.env.get('GITHUB_BRANCH') || 'main';
    const blobs = [];
    for (const e of entries) {
      const b = await gh(`/repos/${repo}/git/blobs`, { method: 'POST', body: JSON.stringify({ content: e.b64, encoding: 'base64' }) });
      blobs.push({ path: e.path, mode: '100644', type: 'blob', sha: b.sha });
    }

    let commitSha = '';
    for (let attempt = 0; attempt < 3; attempt++) {
      const ref = await gh(`/repos/${repo}/git/ref/heads/${branch}`);
      const parent = await gh(`/repos/${repo}/git/commits/${ref.object.sha}`);
      const tree = await gh(`/repos/${repo}/git/trees`, { method: 'POST', body: JSON.stringify({ base_tree: parent.tree.sha, tree: blobs }) });
      const commit = await gh(`/repos/${repo}/git/commits`, {
        method: 'POST',
        body: JSON.stringify({ message: `group images: ${entries.length} (${entries[0].path.split('/').slice(1, 3).join('/')})`, tree: tree.sha, parents: [ref.object.sha] }),
      });
      try {
        await gh(`/repos/${repo}/git/refs/heads/${branch}`, { method: 'PATCH', body: JSON.stringify({ sha: commit.sha }) });
        commitSha = commit.sha;
        break;
      } catch (err) {
        // لو حد عمل commit في نفس الوقت نعيد المحاولة على آخر نسخة
        if ((err as { status?: number }).status !== 422 && (err as { status?: number }).status !== 409) throw err;
      }
    }
    if (!commitSha) return json({ ok: false, error: 'تعارض في GitHub، جرّب تاني' }, 409);

    return json({ ok: true, uploaded: entries.length, commit: commitSha });
  } catch (e) {
    return json({ ok: false, error: (e as Error).message || 'خطأ' }, 500);
  }
});
