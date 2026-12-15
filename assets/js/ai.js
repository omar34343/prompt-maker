/* =====================================================================
   ai.js — الاتصال بنماذج الذكاء الاصطناعي مباشرة من المتصفح.
   المفتاح يُحفظ في متصفح المستخدم فقط ويُرسل مباشرة لمزود الخدمة، لا يمر بأي خادم آخر.
   لإضافة مزود جديد: أضف عنصراً في PROVIDERS ودالة اتصال في CALL.
   ===================================================================== */
const PROVIDERS = {
  gemini: {
    name: "Gemini", by: "Google", note: "فيه طبقة مجانية، الأسهل للبداية",
    keyUrl: "https://aistudio.google.com/apikey", keyHint: "AIza...",
    models: { quick: "gemini-3.5-flash-lite", default: "gemini-3.5-flash", complex: "gemini-3.5-flash" },
  },
  anthropic: {
    name: "Claude", by: "Anthropic", note: "أفضل جودة للنصوص العربية، مدفوع بالاستخدام",
    keyUrl: "https://console.anthropic.com/settings/keys", keyHint: "sk-ant-...",
    models: { quick: "claude-haiku-5-5", default: "claude-sonnet-5-5", complex: "claude-opus-5-5" },
  },
  openai: {
    name: "ChatGPT", by: "OpenAI", note: "مدفوع بالاستخدام",
    keyUrl: "https://platform.openai.com/api-keys", keyHint: "sk-...",
    models: { quick: "gpt-5-mini", default: "gpt-5", complex: "gpt-5" },
  },
};

window.AI = (() => {
  const SKEY = "pm-ai", KEY = p => "pm-key-" + p;
  const read = (store, k) => { try { return store.getItem(k) } catch (e) { return null } };
  const settings = () => { try { return Object.assign({ provider: "gemini", models: {}, remember: true }, JSON.parse(localStorage.getItem(SKEY) || "{}")) } catch (e) { return { provider: "gemini", models: {}, remember: true } } };
  const saveSettings = s => { try { localStorage.setItem(SKEY, JSON.stringify(s)) } catch (e) {} };
  const getKey = p => read(sessionStorage, KEY(p)) || read(localStorage, KEY(p)) || "";
  const setKey = (p, k, remember) => {
    try { localStorage.removeItem(KEY(p)); sessionStorage.removeItem(KEY(p)) } catch (e) {}
    if (!k) return;
    try { (remember ? localStorage : sessionStorage).setItem(KEY(p), k) } catch (e) {}
  };
  const model = (p, tier) => (settings().models[p] || {})[tier] || PROVIDERS[p].models[tier];

  const toB64 = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok({ type: blob.type || "image/png", data: String(r.result).split(",")[1], url: r.result }); r.onerror = no; r.readAsDataURL(blob) });

  async function check(res) {
    if (res.ok) return;
    let msg = "";
    try { const j = await res.json(); msg = (j.error && (j.error.message || j.error)) || j.message || "" } catch (e) {}
    const code = res.status === 401 || res.status === 403 ? "bad_key" : res.status === 429 ? "rate_limited" : res.status === 404 ? "bad_model" : res.status === 400 && /api.?key/i.test(msg) ? "bad_key" : "api";
    throw { code, message: String(msg).slice(0, 300), status: res.status };
  }
  async function sse(res, onEvent) {
    const reader = res.body.getReader(), dec = new TextDecoder(); let buf = "";
    for (;;) {
      const { done, value } = await reader.read(); if (done) break;
      buf += dec.decode(value, { stream: true });
      let i;
      while ((i = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
        if (!line.startsWith("data:")) continue;
        const d = line.slice(5).trim(); if (!d || d === "[DONE]") continue;
        let ev; try { ev = JSON.parse(d) } catch (e) { continue }
        onEvent(ev);
      }
    }
  }

  const CALL = {
    async anthropic({ key, model, input, imgs, signal, emit, tier }) {
      const content = [...imgs.map(i => ({ type: "image", source: { type: "base64", media_type: i.type, data: i.data } })), { type: "text", text: input }];
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", signal,
        headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
        body: JSON.stringify({ model, max_tokens: tier === "complex" ? 8000 : 4096, stream: true, messages: [{ role: "user", content }] }),
      });
      await check(res);
      await sse(res, ev => {
        if (ev.type === "content_block_delta" && ev.delta && ev.delta.text) emit(ev.delta.text);
        if (ev.type === "error") throw { code: "api", message: ev.error && ev.error.message };
      });
    },
    async gemini({ key, model, input, imgs, signal, emit }) {
      const parts = [...imgs.map(i => ({ inline_data: { mime_type: i.type, data: i.data } })), { text: input }];
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse`, {
        method: "POST", signal,
        headers: { "content-type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({ contents: [{ role: "user", parts }] }),
      });
      await check(res);
      await sse(res, ev => {
        const ps = (ev.candidates && ev.candidates[0] && ev.candidates[0].content && ev.candidates[0].content.parts) || [];
        for (const x of ps) if (x.text && !x.thought) emit(x.text);
      });
    },
    async openai({ key, model, input, imgs, signal, emit }) {
      const content = [{ type: "text", text: input }, ...imgs.map(i => ({ type: "image_url", image_url: { url: i.url } }))];
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST", signal,
        headers: { "content-type": "application/json", authorization: "Bearer " + key },
        body: JSON.stringify({ model, stream: true, messages: [{ role: "user", content }] }),
      });
      await check(res);
      await sse(res, ev => { const d = ev.choices && ev.choices[0] && ev.choices[0].delta; if (d && d.content) emit(d.content) });
    },
  };

  /* نفس واجهة sample: sample(input, {modelTier, signal, onText, images}) → {text} */
  async function sample(input, opts = {}) {
    const s = settings(), p = PROVIDERS[s.provider] ? s.provider : "gemini", key = getKey(p);
    if (!key) throw { code: "no_key" };
    const tier = opts.modelTier || "default";
    const imgs = opts.images ? await Promise.all(opts.images.map(toB64)) : [];
    let text = "";
    const emit = d => { text += d; opts.onText && opts.onText({ text, delta: d }) };
    try {
      await CALL[p]({ key, model: model(p, tier), input, imgs, signal: opts.signal, emit, tier });
    } catch (e) {
      if (e && e.name === "AbortError") throw { code: "aborted", text };
      if (e instanceof TypeError) throw { code: "network", text };
      throw Object.assign({ text }, e);
    }
    return { text };
  }
  sample.json = async (input, opts = {}) => {
    const { text } = await sample(input + "\n\nأعد JSON صالحاً فقط، بلا أي نص قبله أو بعده وبلا أسوار كود.", opts);
    const t = text.replace(/```(?:json)?/gi, "");
    const a = t.indexOf("{"), b = t.lastIndexOf("}");
    if (a < 0 || b < a) throw { code: "bad_json", message: "لم تصل نتيجة منظمة" };
    try { return JSON.parse(t.slice(a, b + 1)) } catch (e) { throw { code: "bad_json", message: "تعذرت قراءة النتيجة" } }
  };

  const downloads = {
    save({ filename, data }) {
      const type = /\.json$/.test(filename) ? "application/json" : "text/markdown";
      const url = URL.createObjectURL(new Blob([data], { type: type + ";charset=utf-8" }));
      const a = document.createElement("a"); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      return Promise.resolve();
    },
  };

  /* الإملاء الصوتي بالعربية عبر متصفح المستخدم (Chrome و Safari و Edge) */
  function dictation() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) return null;
    let r = null; const cb = { p() {}, f() {}, s() {} };
    return {
      onPartial: f => (cb.p = f), onFinal: f => (cb.f = f), onState: f => (cb.s = f),
      start() {
        r = new SR(); r.lang = "ar-SA"; r.interimResults = true; r.continuous = true;
        r.onresult = e => { let interim = ""; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) cb.f({ text: t.trim() }); else interim += t } cb.p({ text: interim }) };
        r.onend = () => cb.s({ state: "idle", reason: "stopped" });
        r.onerror = ev => cb.s({ state: "idle", reason: ev.error });
        return new Promise((ok, no) => { try { r.start(); cb.s({ state: "listening" }); ok() } catch (e) { no({ code: "dismissed" }) } });
      },
      stop() { r && r.stop(); return Promise.resolve() },
    };
  }

  function errMsg(e) {
    const m = {
      no_key: "أضف مفتاح API من صفحة الإعدادات أولاً.",
      bad_key: "المفتاح غير صحيح أو انتهت صلاحيته. راجعه في الإعدادات.",
      rate_limited: "طلبات كثيرة أو انتهى رصيدك عند المزود. انتظر قليلاً ثم حاول.",
      bad_model: "اسم النموذج غير موجود عند المزود. عدّله في الإعدادات.",
      network: "تعذر الاتصال. تحقق من الإنترنت.",
      bad_json: "وصل رد غير منظم. حاول مرة أخرى.",
      aborted: "تم الإيقاف.",
    }[e && e.code];
    return m || ("تعذر التنفيذ" + (e && e.message ? ": " + e.message : "، حاول مرة أخرى."));
  }

  return { PROVIDERS, settings, saveSettings, getKey, setKey, model, sample, downloads, dictation, errMsg, hasKey: () => !!getKey(settings().provider) };
})();
