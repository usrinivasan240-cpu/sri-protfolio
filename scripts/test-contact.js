const BASE = "http://localhost:3000";

async function discoverAction() {
  const html = await (await fetch(`${BASE}/contact`)).text();
  const tag = html.match(/<input[^>]*name="\$ACTION_1:0"[^>]*>/);
  if (!tag) throw new Error("ACTION_1:0 input not found");
  const value = tag[0].match(/value="([^"]+)"/);
  if (!value) throw new Error("ACTION_1:0 value not found");
  const parsed = JSON.parse(value[1].replace(/&quot;/g, '"').replace(/&#39;/g, "'"));
  const keyTag = html.match(/<input[^>]*name="\$ACTION_KEY"[^>]*>/);
  const keyValue = keyTag && keyTag[0].match(/value="([^"]+)"/);
  if (!keyValue) throw new Error("ACTION_KEY not found");
  return { id: parsed.id, key: keyValue[1] };
}

async function submit(action, label, overrides = {}) {
  const fd = new FormData();
  fd.set("$ACTION_REF_1", "");
  fd.set("$ACTION_1:0", JSON.stringify({ id: action.id, bound: "$@1" }));
  fd.set("$ACTION_1:1", JSON.stringify([{ status: "idle", message: "" }]));
  fd.set("$ACTION_KEY", action.key);
  fd.set("name", overrides.name ?? "Test User");
  fd.set("email", overrides.email ?? "test@example.com");
  fd.set("subject", overrides.subject ?? "Something else");
  fd.set(
    "message",
    overrides.message ?? "Hello, this is a validation test message for the contact form.",
  );
  fd.set("loaded_at", String(overrides.loaded_at ?? Date.now() - 8000));
  fd.set("website", overrides.website ?? "");

  const res = await fetch(`${BASE}/contact`, {
    method: "POST",
    body: fd,
    redirect: "manual",
  });
  const text = await res.text();
  let verdict = "unknown";
  if (/"status"\s*:\s*"validated"/.test(text)) verdict = "validated (ready for browser delivery)";
  else if (/message has been sent/.test(text)) verdict = "success";
  else if (/not configured/.test(text)) verdict = "warning (delivery unconfigured)";
  else if (/Please correct the highlighted fields/.test(text)) verdict = "validation error";
  else if (/too quickly/.test(text)) verdict = "timing trap";
  else if (/Too many messages/.test(text)) verdict = "rate limited";
  else if (/could not be delivered/.test(text)) verdict = "delivery failed";
  console.log(`${label}: HTTP ${res.status} -> ${verdict}`);
  return verdict;
}

(async () => {
  const action = await discoverAction();
  console.log("action id:", action.id);
  await submit(action, "valid submission");
  await submit(action, "invalid email", { email: "not-an-email" });
  await submit(action, "short message", { message: "hi" });
  await submit(action, "honeypot filled", { website: "spam-bot.example" });
  await submit(action, "too fast", { loaded_at: Date.now() - 500 });
  await submit(action, "rate limit probe 1");
  await submit(action, "rate limit probe 2");
  await submit(action, "rate limit probe 3");
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
