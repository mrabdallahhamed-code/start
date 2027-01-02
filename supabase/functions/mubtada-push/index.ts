// تنبيهات الجوال لمبتدأ: كل إشعار يُضاف في جدول notifications يصل للمستلم على جواله (عميل مسجّل أو ضيف، مكتب شريك، أو إدارة).
// يُستدعى من قاعدة البيانات مباشرة عند إضافة إشعار (مفتاح سري)، أو من المتصفح لجلب المفتاح العام وإرسال إشعار تجريبي.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";
import webpush from "npm:web-push@3.6.7";
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-hook-key" };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const url = Deno.env.get("SUPABASE_URL")!, svc = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const db = createClient(url, svc);
    const { data: vk } = await createClient(url, svc, { db: { schema: "estirdad" } }).rpc("get_vapid");
    if (!vk?.vapid_public) return json({ error: "not configured" }, 503);
    const body = await req.json().catch(() => ({}));
    const action = body.action || "key";
    if (action === "key") return json({ key: vk.vapid_public });
    webpush.setVapidDetails("mailto:info@itqanbs.sa", vk.vapid_public, vk.vapid_private);
    const send = async (profileId: string, msg: Record<string, string>) => {
      const { data: subs } = await db.from("mubtada_push").select("endpoint,p256dh,auth").eq("profile_id", profileId);
      let n = 0; const payload = JSON.stringify(msg);
      await Promise.all((subs || []).map(async (x: any) => {
        try { await webpush.sendNotification({ endpoint: x.endpoint, keys: { p256dh: x.p256dh, auth: x.auth } }, payload, { TTL: 86400 }); n++; }
        catch (e: any) { if (e?.statusCode === 404 || e?.statusCode === 410) await db.from("mubtada_push").delete().eq("endpoint", x.endpoint); }
      }));
      return n;
    };
    if (action === "notif") {
      const { data: k } = await db.from("mubtada_push_key").select("k").eq("id", 1).maybeSingle();
      const hk = req.headers.get("x-hook-key") || "";
      if (!k?.k || hk !== k.k) return json({ error: "غير مسموح" }, 401);
      const { data: n } = await db.from("notifications").select("id,recipient_id,title,body,link").eq("id", body.id).single();
      if (!n) return json({ sent: 0 });
      const link = (n.link || "").replace(/^\/+/, "");
      return json({ sent: await send(n.recipient_id, { title: n.title || "مبتدأ", body: n.body || "", url: "/" + link, tag: "n-" + n.id }) });
    }
    const user = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: req.headers.get("Authorization") || "" } } });
    const { data: { user: u } } = await user.auth.getUser();
    if (!u) return json({ error: "غير مسموح" }, 401);
    if (action === "test") return json({ sent: await send(u.id, { title: "مبتدأ — إشعار تجريبي", body: "التنبيهات تعمل على هذا الجهاز ✅", url: "/", tag: "test" }) });
    return json({ error: "إجراء غير معروف" }, 400);
  } catch (e) { return json({ error: String((e as Error)?.message || e) }, 500); }
});
