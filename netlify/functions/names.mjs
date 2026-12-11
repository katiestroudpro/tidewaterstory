// Class demo: the newsletter form in the "My Business" template sends a first
// and last name here. Names are stored in Netlify Blobs and shown on
// /resources/names. Only a first name and last initial are ever sent back out.
import { getStore } from "@netlify/blobs";

const MAX_LEN = 40;
const MAX_ENTRIES = 300;

function clean(value) {
  return String(value ?? "")
    .replace(/[\u0000-\u001F\u007F<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_LEN);
}

export default async (req) => {
  const store = getStore("class-names");

  if (req.method === "POST") {
    let first = "";
    let last = "";
    const type = req.headers.get("content-type") || "";
    if (type.includes("application/json")) {
      const body = await req.json().catch(() => ({}));
      first = clean(body.first);
      last = clean(body.last);
    } else {
      const form = await req.formData().catch(() => null);
      first = clean(form?.get("first"));
      last = clean(form?.get("last"));
    }

    if (first) {
      const { blobs } = await store.list();
      if (blobs.length < MAX_ENTRIES) {
        const key = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        await store.setJSON(key, { first, last, at: new Date().toISOString() });
      }
    }
    return new Response(null, {
      status: 303,
      headers: { Location: "/resources/names/?added=1" },
    });
  }

  if (req.method === "GET") {
    const { blobs } = await store.list();
    const keys = blobs.map((b) => b.key).sort();
    const entries = await Promise.all(keys.map((k) => store.get(k, { type: "json" })));
    const names = entries
      .filter(Boolean)
      .map((e) => ({
        name: e.last ? `${e.first} ${e.last.charAt(0).toUpperCase()}.` : e.first,
        at: e.at,
      }));
    return Response.json(names, { headers: { "Cache-Control": "no-store" } });
  }

  if (req.method === "DELETE") {
    const adminKey = process.env.NAMES_ADMIN_KEY;
    if (!adminKey || req.headers.get("x-admin-key") !== adminKey) {
      return new Response("Not allowed", { status: 403 });
    }
    const { blobs } = await store.list();
    await Promise.all(blobs.map((b) => store.delete(b.key)));
    return Response.json({ cleared: blobs.length });
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config = { path: "/api/names" };
