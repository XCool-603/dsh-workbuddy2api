/**
 * images.js - WorkBuddy / CodeBuddy 官方文生图与图生图上游客户端 (/v2/images/generations & /v2/images/edits)
 */

export async function executeImageRequest(client, account, req = {}, isEdit = false, signal = undefined) {
  const rawModel = String(req.model || '').replace(/^(cn:|global:|solo:|trae:)/i, '').trim();
  const model = rawModel || (isEdit ? 'hunyuan-image-v2.0-general-edit' : 'hunyuan-image-v3.0');
  const lower = model.toLowerCase();
  const size = String(req.size || '1024x1024').trim() || '1024x1024';
  const n = Math.max(1, Number(req.n || 1) || 1);

  const payload = {
    model,
    prompt: String(req.prompt || ''),
    size,
    n
  };

  const isHunyuan = lower.startsWith('hunyuan-');
  const isGemini = lower.startsWith('gemini-');
  if (!isHunyuan && !isGemini) {
    payload.response_format = req.response_format || 'b64_json';
    if (req.quality) payload.quality = req.quality;
    if (req.style) payload.style = req.style;
    if (req.background) payload.background = req.background;
  } else if (isHunyuan) {
    if (req.footnote !== undefined) payload.footnote = req.footnote;
    if (req.revise !== undefined) payload.revise = req.revise;
  }

  if (Array.isArray(req.image) && req.image.length > 0) {
    payload.image = req.image.length === 1 ? req.image[0] : req.image;
  } else if (typeof req.image === 'string' && req.image.trim()) {
    payload.image = req.image.trim();
  }
  if (req.input_fidelity) payload.input_fidelity = req.input_fidelity;

  const apiPath = isEdit ? '/v2/images/edits' : '/v2/images/generations';
  const bases = [client.getChatBase(account)];
  const billingBase = client.getBillingBase(account);
  if (billingBase && !bases.includes(billingBase)) {
    bases.push(billingBase);
  }

  const headers = client.buildHeaders(account, true);
  headers['Accept'] = 'application/json';
  headers['Content-Type'] = 'application/json';

  for (let i = 0; i < bases.length; i++) {
    const url = `${bases[i]}${apiPath}`;
    const res = await client._fetchForAccount(account, url, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: signal || AbortSignal.timeout(120000)
    });

    if (res.status === 404 && i < bases.length - 1) {
      continue;
    }

    const text = await res.text().catch(() => '');
    if (!res.ok) {
      return {
        ok: false,
        status: res.status,
        kind: client.classifyError(res.status, text),
        message: text || `HTTP ${res.status}`
      };
    }

    let parsed = {};
    try {
      parsed = JSON.parse(text);
    } catch (e) {
      return {
        ok: false,
        status: 502,
        kind: client.classifyError(502, text),
        message: `Invalid upstream image JSON: ${e.message}`
      };
    }

    // 网关信封 { code: 0, data: { created, data: [...], usage: { credit } } }
    if (parsed && typeof parsed.code === 'number') {
      if (parsed.code !== 0) {
        return {
          ok: false,
          status: 502,
          kind: client.classifyError(400, parsed.msg || text),
          message: `Upstream image error (code ${parsed.code}): ${parsed.msg || 'unknown'}`
        };
      }
      const inner = parsed.data || {};
      const items = Array.isArray(inner.data) ? inner.data : (Array.isArray(parsed.data) ? parsed.data : []);
      return {
        ok: true,
        status: 200,
        created: inner.created || Math.floor(Date.now() / 1000),
        data: items,
        usage: inner.usage || {}
      };
    }

    const flatItems = Array.isArray(parsed.data) ? parsed.data : [];
    return {
      ok: true,
      status: 200,
      created: parsed.created || Math.floor(Date.now() / 1000),
      data: flatItems,
      usage: parsed.usage || {}
    };
  }

  return { ok: false, status: 404, kind: client.classifyError(404, ''), message: 'Upstream image endpoint not found' };
}
