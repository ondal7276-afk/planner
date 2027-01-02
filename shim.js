// 플래너 앱: 로그인과 저장(수파베이스). 여기에는 공개용 열쇠만 있고, 적은 내용은 로그인해야 읽을 수 있음
(() => {
  const URL_ = 'https://htzckpiwjlhvubqqebpn.supabase.co', KEY = 'sb_publishable_ApCOxpBb4TVj2fliNJ4Buw_pwXKiTd7', ID = 'planner@ondal7276-afk.github.io';
  const sb = supabase.createClient(URL_, KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } });
  const $ = i => document.getElementById(i), bad = e => { const x = new Error(e.message); x.code = e.code; return x };
  let uid = '', go, out = false; const signed = new Promise(r => go = r);

  // 설치 버튼: 바로 설치 창을 띄우고, 안 되는 기기에서는 순서를 알려 줌
  let ip = null; const app = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true, UA = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1);
  const how = () => /KAKAOTALK|NAVER|; wv\)|Instagram|FBAN/i.test(UA) ? '지금은 다른 앱 안에서 열려 있어서 설치할 수 없어요. 주소를 복사해서 ' + (ios ? 'Safari' : '크롬') + '에 붙여 넣고 다시 눌러 주세요.'
    : ios ? (/CriOS/.test(UA) ? '주소창 오른쪽의 공유 그림(네모에 위로 향한 화살표)을 누르고, 아래로 내려 ‘홈 화면에 추가’를 누르세요.' : '공유 버튼(네모에 위로 향한 화살표)을 누르고, 아래로 내려 ‘홈 화면에 추가’를 누르세요. 버튼이 안 보이면 점 세 개(…) 안에 있어요.')
    : /Android/.test(UA) ? '점 세 개(⋮)를 누르고 목록을 아래로 밀어 ‘홈 화면에 추가’나 ‘앱 설치’를 누르세요. 메뉴에 ‘Chrome에서 열기’가 있으면 그것을 먼저 누르고 다시 해 주세요.'
    : '점 세 개(⋮) → ‘전송, 저장, 공유’ → ‘페이지를 앱으로 설치’를 누르세요. 이미 설치했다면 바탕화면의 똥머리 그림을 여세요.';
  const paint = () => document.querySelectorAll('.ins').forEach(b => b.hidden = app());
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ip = e; paint() });
  addEventListener('appinstalled', () => { ip = null; document.querySelectorAll('.inh').forEach(p => p.textContent = '설치했어요. 홈 화면이나 앱 목록에서 똥머리 그림을 눌러 여세요.') });
  document.addEventListener('click', async e => { const b = e.target.closest?.('.ins button'); if (!b) return; const h = b.parentNode.querySelector('.inh'); if (ip) { const p = ip; ip = null; p.prompt(); const c = await p.userChoice.catch(() => null); if (c?.outcome != 'accepted') h.textContent = how() } else h.textContent = how() });
  const INS = '<div class="ins"><button type="button">이 기기에 설치하기</button><p class="inh" role="status"></p></div>';

  // 로그인 화면
  const gate = document.createElement('div'); gate.id = 'gate';
  gate.innerHTML = `<form id="gf"><img src="avatar.webp" alt="" width="90" height="119"><h1>똥머리's 2027</h1><p id="gs">여는 중이에요…</p><div id="gb" hidden><input type="text" name="username" autocomplete="username" value="${ID}" hidden><label for="gp">비밀번호</label><input id="gp" type="password" name="password" autocomplete="current-password" required><label class="gv"><input type="checkbox" id="gc">비밀번호 보기</label><button>들어가기</button></div><p id="ge" role="alert"></p>${INS}</form>`;
  const ask = () => { $('gs').textContent = '처음 한 번만 적으면 돼요.'; $('gb').hidden = false; $('gp').focus() };
  document.addEventListener('DOMContentLoaded', () => {
    document.body.append(gate);
    $('gc').onchange = e => $('gp').type = e.target.checked ? 'text' : 'password';
    $('gf').onsubmit = async e => {
      e.preventDefault(); const b = $('gb').querySelector('button'); b.disabled = true; $('ge').textContent = '';
      const { data, error } = await sb.auth.signInWithPassword({ email: ID, password: $('gp').value }).catch(error => ({ error }));
      b.disabled = false;
      if (error) { $('ge').textContent = /invalid login/i.test(error.message) ? '비밀번호가 맞지 않아요.' : /rate|many/i.test(error.message) ? '여러 번 틀려서 잠깐 막혔어요. 조금 뒤에 다시 해 주세요.' : '인터넷 연결을 확인하고 다시 해 주세요.'; return }
      enter(data.session);
    };
    let was = ''; try { was = JSON.parse(localStorage['sb-htzckpiwjlhvubqqebpn-auth-token'] || '{}').user?.id || '' } catch { }
    if (was) enter({ user: { id: was } });
    sb.auth.getSession().then(({ data, error }) => { if (data?.session) { if (!uid) enter(data.session) } else if (!uid) ask(); else if (!error && navigator.onLine && !localStorage['sb-htzckpiwjlhvubqqebpn-auth-token']) { document.body.append(gate); ask() } }).catch(() => uid || ask());
    const i = document.createElement('div'); i.innerHTML = INS; i.firstChild.classList.add('sec'); $('cd')?.append(i.firstChild); paint();
    const s = document.createElement('div'); s.className = 'sec';
    s.innerHTML = '<h3>이 기기에서 나가기</h3><p class="sm" style="margin:0 0 8px">남이 쓰는 기기에서만 누르세요. 적은 내용은 지워지지 않아요.</p><button type="button" id="lo" class="main">로그아웃</button>';
    $('cd')?.append(s);
    $('lo').onclick = async () => { if (Q.length || /저장 중|저장하지 못/.test($('st').textContent)) { $('lo').textContent = '인터넷에 다 올라간 뒤에 눌러 주세요'; drain(); return } out = true; await sb.auth.signOut({ scope: 'local' }); await wipe(); location.reload() };
  });
  function enter(s) { uid = s.user.id; $('gp').value = ''; gate.remove(); go(uid); if (live) again() }
  sb.auth.onAuthStateChange((ev) => { if (ev == 'SIGNED_OUT' && uid && !out) { document.body.append(gate); ask() } });

  // 저장: 먼저 이 기기에 적어 두고(Q), 인터넷이 되면 차례로 보관함에 올림. C는 보관함에 있는 내용
  const C = new Map(), B = new Map(); let Q = [], cb, live = false, seq = 0, net = navigator.onLine, idb = null, stuck = false;
  const obj = v => v && typeof v == 'object' && !Array.isArray(v), mix = (a, b) => { const o = { ...a }; for (const k in b) o[k] = obj(b[k]) ? mix(obj(o[k]) ? o[k] : {}, b[k]) : b[k]; return o };
  const IDB = new Promise(ok => { try { const o = indexedDB.open('planner', 1); o.onupgradeneeded = () => { const d = o.result; d.createObjectStore('docs', { keyPath: 'id' }); d.createObjectStore('queue', { keyPath: 'n' }); d.createObjectStore('pics'); d.createObjectStore('meta') }; o.onsuccess = () => { idb = o.result; idb.onversionchange = () => idb.close(); ok(idb) }; o.onerror = o.onblocked = () => ok(null) } catch { ok(null) } });
  const tx = (stores, f, mode = 'readwrite') => new Promise((ok, no) => { const t = idb.transaction(stores, mode); let v; t.oncomplete = () => ok(v); t.onerror = t.onabort = () => no(t.error || new Error('idb')); v = f(t, x => v = x) });
  const all = n => tx([n], (t, set) => { t.objectStore(n).getAll().onsuccess = e => set(e.target.result) }, 'readonly');
  const keep = rows => idb && rows.length && tx(['docs'], t => { for (const x of rows) x.data ? t.objectStore('docs').put(x) : t.objectStore('docs').delete(x.id) }).catch(() => { });
  const wipe = async () => { if (await IDB) await tx(['docs', 'queue', 'pics', 'meta'], t => { for (const n of ['docs', 'queue', 'pics', 'meta']) t.objectStore(n).clear() }).catch(() => { }) };
  const at = (id, until) => { let d = C.get(id)?.data; for (const o of Q) { if (o === until) break; if (o.id == id) d = o.op == 'delete' ? undefined : o.op == 'set' ? o.d : mix(d, o.d) } return d };
  const fire = () => { chip(); if (!live || !cb) return; const ids = new Set([...C.keys(), ...Q.map(o => o.id)]), docs = []; for (const id of ids) { const d = at(id); if (d) docs.push({ id, data: () => d }) } cb({ docs, metadata: { fromCache: false } }) };
  const take = r => { if (!r?.id) return false; const o = C.get(r.id); if (o && o.updated_at > r.updated_at) return false; if (B.has(r.id) && B.get(r.id) > r.updated_at) return false; C.set(r.id, { data: r.data, updated_at: r.updated_at }); return true };
  const q = async p => { const { data, error } = await p; if (error) throw bad(error); return data };

  // 위쪽에 지금 상태를 보여 줌
  const ofl = document.createElement('span'); ofl.id = 'of'; ofl.setAttribute('role', 'status');
  function chip() { const e = $('st'); if (!e) return; if (!ofl.isConnected) { e.after(ofl); new MutationObserver(chip).observe(e, { childList: true, characterData: true, subtree: true }) }
    const ok = e.textContent == '저장됨', t = !live || !ok ? '' : stuck ? '올리지 못한 글이 있어요' : !net ? (Q.length ? '인터넷 없음 · 이 기기에 저장됨' : '인터넷 없음') : ''; if (ofl.textContent != t) ofl.textContent = t; e.style.display = t ? 'none' : '' }

  async function pull() {
    const n = ++seq, t0 = new Map(C), got = [];
    for (let i = 0; ; i += 1000) { const d = await q(sb.from('docs').select('id,data,updated_at').order('id').range(i, i + 999)); got.push(...d); if (d.length < 1000) break }
    net = true; if (n != seq) return;
    const have = new Set(got.map(r => r.id)), ch = got.filter(r => C.get(r.id)?.updated_at != r.updated_at && take(r));
    // 로그인이 풀린 채 빈 목록이 오면 기기에 있는 내용을 지우지 않음
    if (!got.length && t0.size && !(await sb.auth.getSession()).data?.session) throw new Error('auth');
    for (const [id, r] of t0) if (!have.has(id) && C.get(id) === r) { C.delete(id); ch.push({ id }) }
    keep(ch); if (idb) tx(['meta'], t => t.objectStore('meta').put(uid, 'uid')).catch(() => { });
    live = true; fire(); drain();
  }
  let wait, slow = 4000; const again = (ms = 0) => { clearTimeout(wait); wait = setTimeout(() => pull().then(() => slow = 4000).catch(() => { net = false; chip(); if (!live && $('st')) $('st').textContent = '인터넷 연결을 기다리고 있어요'; again(slow = Math.min(slow * 1.5, 30000)) }), ms) };
  function listen() {
    sb.channel('docs').on('postgres_changes', { event: '*', schema: 'public', table: 'docs' }, p => {
      if (p.eventType == 'DELETE') { if (p.old?.id && C.delete(p.old.id)) { keep([{ id: p.old.id }]); fire() } return }
      if (p.new?.data) { if (take(p.new)) { keep([{ id: p.new.id, ...C.get(p.new.id) }]); fire() } } else again();
    }).subscribe(s => { if (s == 'SUBSCRIBED') again() });
  }

  // 올리기
  let last = 0; const num = () => last = Math.max(Date.now() * 1000, last + 1);
  async function add(op, id, d) {
    let o = Q.findLast(o => o.id == id);
    if (o && o.op != 'delete' && op != 'delete' && !o.busy) { if (op == 'set') { o.op = 'set'; o.d = d } else { if (o.op == 'update') for (const k in d) if (!(k in o.base)) o.base[k] = C.get(id)?.data?.[k] ?? null; o.d = mix(o.d, d) } o.v++ }
    else { const now = at(id); o = { n: num(), op, id, d, v: 1, base: {}, far: false }; if (op == 'update') for (const k in d) o.base[k] = now?.[k] ?? null; Q.push(o) }
    if (!net || !navigator.onLine) o.far = true;
    const { busy, ...row } = o;
    if (idb) { await tx(['queue'], t => t.objectStore('queue').put(row)); fire(); drain() } else { fire(); await drain(true); if (Q.includes(o)) throw new Error('offline') }
  }
  // 끊긴 동안 두 기기에서 같은 글칸을 고쳤으면 어느 쪽도 지우지 않고 이어 붙임
  const TXT = new Set(['note', 'thx', 'a', 'b', 'c', 's', 'r', 'm', 'qm', 'qk', 'goal', 'l', 'n', 'ex']);
  // 줄마다 비교해서, 다른 기기에서 새로 적은 줄만 제자리에 끼워 넣음(그쪽에서 지운 줄은 안전하게 남겨 둠)
  const weave = (m, w, c) => { const M = m.split('\n'), W = new Set(w.split('\n')), L = c.split('\n'); let p = -1; for (const x of L) { const i = M.indexOf(x, p + 1); if (i >= 0) { p = i; continue } if (!x.trim() || W.has(x) || M.includes(x)) continue; M.splice(++p, 0, x) } return M.join('\n') };
  const both = (mine, base, cur) => { const d = { ...mine }; for (const k in d) { const m = d[k], w = base[k] ?? '', c = cur?.[k]; if (TXT.has(k) && typeof m == 'string' && typeof c == 'string' && typeof w == 'string' && c != w && c != m && c.trim()) d[k] = m.trim() ? weave(m, w, c) : c } return d };
  // 합쳐진 칸을 지금 쓰고 있으면, 그 칸에도 다른 기기의 글을 넣어서 다음 저장 때 덮어쓰지 않게 함
  let comp = false; const wait4 = []; addEventListener('compositionstart', () => comp = true, true); addEventListener('compositionend', () => { comp = false; wait4.splice(0).forEach(f => f()) }, true);
  const show = (id, k, base, cur) => { const f = () => { const a = document.activeElement; if (a?.tagName != 'TEXTAREA' || a.dataset.doc != id || a.dataset.f != k) return; const t = both({ [k]: a.value }, { [k]: base }, { [k]: cur })[k]; if (t === a.value) return; const e = a.value.length - a.selectionEnd; a.value = t; a.setSelectionRange(t.length - e, t.length - e); a.dispatchEvent(new Event('input', { bubbles: true })) }; comp ? wait4.push(f) : f() };
  const isNet = e => !navigator.onLine || !e.code || /fetch|network|load failed|timeout|abort|jwt/i.test(e.message) || /^(PGRST30|42501|08|53|57|5\d\d$)/.test(e.code);
  let run = null, more = false;
  function drain() { if (run) { more = true; return run } run = (async () => { do { more = false; await send() } while (more) })().finally(() => run = null); return run }
  async function send() {
    if (!live || !Q.length) return; stuck = false;
    for (const o of [...Q]) {
      if (!Q.includes(o)) continue; o.busy = true; const v = o.v; let row = null, mix2 = [];
      try {
        if (o.op == 'delete') { await q(sb.from('docs').delete().eq('id', o.id)); B.set(o.id, C.get(o.id)?.updated_at || ''); C.delete(o.id); keep([{ id: o.id }]) }
        else {
          let d = o.d;
          if (o.far && o.op == 'update') { const [cur] = await q(sb.from('docs').select('id,data,updated_at').eq('id', o.id)); d = both(d, o.base, cur?.data); mix2 = Object.keys(d).filter(k => d[k] !== o.d[k]).map(k => [o.id, k, o.base[k], cur.data[k]]) }
          row = o.op == 'set' ? await q(sb.from('docs').upsert({ uid, id: o.id, data: d }, { onConflict: 'uid,id' }).select('id,data,updated_at').single()) : await q(sb.rpc('patch_doc', { p_id: o.id, p: d }));
          if (take(row)) keep([{ id: o.id, ...C.get(o.id) }]);
        }
        net = true;
      } catch (e) { o.busy = false; if (isNet(e)) { net = false; for (const x of Q) x.far = true; if (idb) tx(['queue'], t => { for (const { busy, ...x } of Q) t.objectStore('queue').put(x) }).catch(() => { }); again(slow); chip(); return } stuck = true; console.warn('올리지 못함', o.id, e.code); continue }
      o.busy = false; Q = Q.filter(x => x !== o);
      if (idb) await tx(['queue'], t => { const s = t.objectStore('queue'); s.get(o.n).onsuccess = e => { if (!e.target.result || e.target.result.v <= v) s.delete(o.n) } }).catch(() => { });
      fire(); mix2.forEach(x => show(...x));
    }
  }
  const ref = id => ({ get: async () => ({ exists: true, data: () => at(id) }), set: d => add('set', id, d), update: d => add('update', id, d), delete: () => add('delete', id) });
  // 이 기기에 있는 내용부터 보여 준 다음 인터넷에서 새 내용을 받음
  async function boot() {
    if (await IDB) try {
      const [m] = [await tx(['meta'], (t, set) => { t.objectStore('meta').get('uid').onsuccess = e => set(e.target.result) }, 'readonly')];
      if (m && m != uid) await wipe(); else { for (const r of await all('docs')) if (!C.has(r.id)) C.set(r.id, { data: r.data, updated_at: r.updated_at }); const old = await all('queue'); Q = [...old.map(o => ({ ...o, far: true })), ...Q].sort((a, b) => a.n - b.n); if (m == uid) { live = true; fire() } }
      navigator.storage?.persist?.();
    } catch { }
    again(); listen();
  }

  // 책 표지: 비공개 보관함에서 본인만 내려받음
  const pic = new Map();
const pget = id => idb ? tx(['pics'], (t, set) => { t.objectStore('pics').get(id).onsuccess = e => set(e.target.result) }, 'readonly').catch(() => null) : null, pput = (id, b) => idb && tx(['pics'], t => t.objectStore('pics').put(b, id)).catch(() => { });
  const load = async id => { await IDB; let b = await pget(id); if (!b) { const { data, error } = await sb.storage.from('covers').download(uid + '/' + id).catch(error => ({ error })); if (error || !data) return setTimeout(() => pic.delete(id), 8000); b = data; pput(id, b) } pic.set(id, URL.createObjectURL(b)); fire() };
  window.coverUrl = id => { if (!/^[\w-]+\.jpg$/.test(id || '') || !uid) return ''; if (!pic.has(id)) { pic.set(id, ''); load(id) } return pic.get(id) };
  const caps = {
    db: { collection: () => ({ doc: ref, onSnapshot: f => { cb = f; boot() } }) },
    user: { id: async () => uid },
    assets: { upload: async b => { const id = crypto.randomUUID() + '.jpg'; await q(sb.storage.from('covers').upload(uid + '/' + id, b, { contentType: 'image/jpeg' })); pput(id, b); pic.set(id, URL.createObjectURL(b)); return { id } } },
    downloads: { save: async ({ filename, data }) => {
      const f = new File([data], filename, { type: filename.endsWith('.json') ? 'application/json' : 'text/csv' });
      if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] })) return navigator.share({ files: [f] });
      const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000) } },
  };
  window.claude = { use: n => n == 'downloads' ? Promise.resolve(caps[n]) : signed.then(() => caps[n] || null) };

  // 다시 열었을 때: 날짜가 바뀌었으면 새로 열고, 아니면 다른 기기에서 적은 내용을 받아 옴
  const dayOf = () => new Date().toDateString(); let day = dayOf();
  const wake = () => { if (document.hidden || !uid) return; if (dayOf() != day && !/저장 중|저장하지 못/.test($('st').textContent) && !document.querySelector('dialog[open]')) { location.reload(); return } again() };
  document.addEventListener('visibilitychange', wake); addEventListener('online', () => { slow = 4000; again() }); addEventListener('offline', () => { net = false; chip() });
  if ('serviceWorker' in navigator && (location.protocol == 'https:' || location.hostname == 'localhost')) navigator.serviceWorker.register('sw.js');
})();
