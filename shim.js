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
    sb.auth.getSession().then(({ data }) => data.session ? enter(data.session) : ask()).catch(ask);
    const i = document.createElement('div'); i.innerHTML = INS; i.firstChild.classList.add('sec'); $('cd')?.append(i.firstChild); paint();
    const s = document.createElement('div'); s.className = 'sec';
    s.innerHTML = '<h3>이 기기에서 나가기</h3><p class="sm" style="margin:0 0 8px">남이 쓰는 기기에서만 누르세요. 적은 내용은 지워지지 않아요.</p><button type="button" id="lo" class="main">로그아웃</button>';
    $('cd')?.append(s);
    $('lo').onclick = async () => { if (/저장 중|저장하지 못/.test($('st').textContent)) { $('lo').textContent = '저장이 끝난 뒤에 눌러 주세요'; return } out = true; await sb.auth.signOut({ scope: 'local' }); location.reload() };
  });
  function enter(s) { uid = s.user.id; $('gp').value = ''; gate.remove(); go(uid) }
  sb.auth.onAuthStateChange((ev) => { if (ev == 'SIGNED_OUT' && uid && !out) { document.body.append(gate); ask() } });

  // 저장
  const C = new Map(), B = new Map(); let cb, fail, live = false, seq = 0;
  const fire = () => live && cb({ docs: [...C].map(([id, r]) => ({ id, data: () => r.data })), metadata: { fromCache: false } });
  const take = r => { if (!r?.id) return false; const o = C.get(r.id); if (o && o.updated_at > r.updated_at) return false; if (B.has(r.id) && B.get(r.id) > r.updated_at) return false; C.set(r.id, { data: r.data, updated_at: r.updated_at }); return true };
  const q = async p => { const { data, error } = await p; if (error) throw bad(error); return data };
  async function pull() {
    const n = ++seq, t0 = new Map(C), all = [];
    for (let i = 0; ; i += 1000) { const d = await q(sb.from('docs').select('id,data,updated_at').order('id').range(i, i + 999)); all.push(...d); if (d.length < 1000) break }
    if (n != seq) return;
    const have = new Set(all.map(r => r.id)); all.forEach(take);
    for (const [id, r] of t0) if (!have.has(id) && C.get(id) === r) C.delete(id);
    live = true; fire();
  }
  let wait; const again = (ms = 0) => { clearTimeout(wait); wait = setTimeout(() => pull().catch(() => { if (!live && $('st')) $('st').textContent = '인터넷 연결을 기다리고 있어요'; again(5000) }), ms) };
  function listen() {
    sb.channel('docs').on('postgres_changes', { event: '*', schema: 'public', table: 'docs' }, p => {
      if (p.eventType == 'DELETE') { if (p.old?.id && C.delete(p.old.id)) fire(); return }
      if (p.new?.data ? take(p.new) : (again(), false)) fire();
    }).subscribe(s => { if (s == 'SUBSCRIBED') again() });
  }
  const ref = id => ({
    get: async () => ({ exists: true, data: () => C.get(id)?.data }),
    set: async d => { take(await q(sb.from('docs').upsert({ uid, id, data: d }, { onConflict: 'uid,id' }).select('id,data,updated_at').single())); fire() },
    update: async d => { take(await q(sb.rpc('patch_doc', { p_id: id, p: d }))); fire() },
    delete: async () => { await q(sb.from('docs').delete().eq('id', id)); B.set(id, C.get(id)?.updated_at || ''); C.delete(id); fire() },
  });

  // 책 표지: 비공개 보관함에서 본인만 내려받음
  const pic = new Map();
  window.coverUrl = id => { if (!/^[\w-]+\.jpg$/.test(id || '') || !uid) return ''; if (!pic.has(id)) { pic.set(id, ''); sb.storage.from('covers').download(uid + '/' + id).then(({ data, error }) => { if (error) return setTimeout(() => pic.delete(id), 5000); pic.set(id, URL.createObjectURL(data)); fire() }) } return pic.get(id) };
  const caps = {
    db: { collection: () => ({ doc: ref, onSnapshot: (f, e) => { cb = f; fail = e; again(); listen() } }) },
    user: { id: async () => uid },
    assets: { upload: async b => { const id = crypto.randomUUID() + '.jpg'; await q(sb.storage.from('covers').upload(uid + '/' + id, b, { contentType: 'image/jpeg' })); pic.set(id, URL.createObjectURL(b)); return { id } } },
    downloads: { save: async ({ filename, data }) => {
      const f = new File([data], filename, { type: filename.endsWith('.json') ? 'application/json' : 'text/csv' });
      if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] })) return navigator.share({ files: [f] });
      const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000) } },
  };
  window.claude = { use: n => n == 'downloads' ? Promise.resolve(caps[n]) : signed.then(() => caps[n] || null) };

  // 다시 열었을 때: 날짜가 바뀌었으면 새로 열고, 아니면 다른 기기에서 적은 내용을 받아 옴
  const dayOf = () => new Date().toDateString(); let day = dayOf();
  const wake = () => { if (document.hidden || !uid) return; if (dayOf() != day && !/저장 중|저장하지 못/.test($('st').textContent) && !document.querySelector('dialog[open]')) { location.reload(); return } again() };
  document.addEventListener('visibilitychange', wake); addEventListener('online', wake);
  if ('serviceWorker' in navigator && location.protocol == 'https:') navigator.serviceWorker.register('sw.js');
})();
