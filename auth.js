/* Platinum Books — admin login */
'use strict';
const AUTH_COPY = {
  login: ['Welcome back', 'Sign in to the Platinum Express books.'],
  signup: ['Request access', 'Create your staff login. An admin approves it before you can see the books. The owner enters the setup code once to become the admin.'],
  forgot: ['Reset your password', 'We will email you a link to set a new password.'],
  newpass: ['Set a new password', 'Choose a password with at least 8 characters.'],
  pending: ['Waiting for approval', 'Your login works, but an admin still needs to give you a role. Ask the Platinum Express admin to approve you in Settings › Staff.'],
  disabled: ['Access switched off', 'Your account has been disabled by an admin.'],
  offline: ['Can’t reach the server', 'Check your internet connection and reload the page.']
};
// Username logins: a username like "Luaano" signs in as luaano@platinumexpress.invalid.
// .invalid is a reserved ending (RFC 2606), so no real inbox can ever sit behind it.
const LOGIN_DOMAIN = 'platinumexpress.invalid';
const loginEmail = s => { s = String(s || '').trim().toLowerCase(); return s.includes('@') ? s : s + '@' + LOGIN_DOMAIN; };
const isUsernameLogin = e => String(e || '').toLowerCase().endsWith('@' + LOGIN_DOMAIN);
const shownLogin = e => isUsernameLogin(e) ? String(e).slice(0, -LOGIN_DOMAIN.length - 1) : (e || '');
function showAuth(view, note) {
  const [h, p] = AUTH_COPY[view] || AUTH_COPY.login; const a = $('#auth');
  const field = (n, l, t, ac) => `<label class="f">${l}<div class="pw"><input class="inp" name="${n}" type="${t}" autocomplete="${ac}"${ac === 'username' ? ' autocapitalize="none" autocorrect="off" spellcheck="false"' : ''} required ${t === 'password' ? 'minlength="8"' : ''}>${t === 'password' ? `<button type="button" class="eye" data-eye aria-label="Show password">${ico('eye')}</button>` : ''}</div></label>`;
  let body = '';
  if (view === 'login') body = `<form id="af" data-mode="login">${field('email', 'Username or email', 'text', 'username')}${field('password', 'Password', 'password', 'current-password')}<button class="btn pri big" type="submit">Sign in ${ico('arrow')}</button></form><div class="alinks"><button class="lnk" data-auth="forgot">Forgot password?</button><button class="lnk" data-auth="signup">Request access</button></div>`;
  if (view === 'signup') body = `<form id="af" data-mode="signup"><label class="f">Full name<input class="inp" name="name" autocomplete="name" required></label>${field('email', 'Work email', 'email', 'username')}${field('password', 'Choose a password', 'password', 'new-password')}<label class="f">Owner setup code <span class="mut" style="font-weight:500">(owner only — staff leave blank)</span><input class="inp" name="code" autocomplete="off"></label><button class="btn pri big" type="submit">Create login</button></form><div class="alinks"><button class="lnk" data-auth="login">Back to sign in</button></div>`;
  if (view === 'forgot') body = `<form id="af" data-mode="forgot">${field('email', 'Email', 'text', 'username')}<button class="btn pri big" type="submit">Send reset link</button></form><div class="alinks"><button class="lnk" data-auth="login">Back to sign in</button></div>`;
  if (view === 'newpass') body = `<form id="af" data-mode="newpass">${field('password', 'New password', 'password', 'new-password')}<button class="btn pri big" type="submit">Save password</button></form>${S.session && !note ? '<div class="alinks"><button class="lnk" data-auth="refresh">Cancel</button></div>' : ''}`;
  if (view === 'pending') body = `<div class="who">${esc(shownLogin(S.profile?.email))}</div><form id="af" data-mode="claim" style="margin-top:14px"><label class="f">Owner? Enter the setup code<input class="inp" name="code" autocomplete="off"></label><button class="btn big" type="submit">Become admin</button></form><div class="alinks" style="justify-content:center"><button class="btn" data-auth="refresh">Check again</button><button class="btn" data-auth="signout">Sign out</button></div>`;
  if (view === 'disabled') body = `<div class="who">${esc(shownLogin(S.profile?.email))}</div><div class="alinks" style="justify-content:center"><button class="btn" data-auth="refresh">Check again</button><button class="btn" data-auth="signout">Sign out</button></div>`;
  if (view === 'offline') body = `<button class="btn pri big" data-auth="reload">Reload</button>`;
  a.innerHTML = `<div class="auth-bg">${tireMark("left:-8vw;bottom:2vh;width:125vw;max-width:none;transform:rotate(-9deg);opacity:.75")}</div><div class="auth-card card" role="dialog" aria-labelledby="ah">
<div class="auth-brand">${MARK('auth')}<div><b>Platinum <span>Express</span></b><i>LOGISTICS LIMITED · BOOKS</i></div></div>
<h1 id="ah">${h}</h1><p class="mut">${p}</p><p class="amsg" id="amsg" role="alert">${note ? esc(note) : ''}</p>${body}<div class="mp-credit mp-auth"><span>Developed by</span><span class="mp-chip"><img src="mp-developers.png" alt="M&amp;P Developers — Web, Security, Software"></span></div></div>
<div class="auth-foot">Built by M&amp;P Developers</div>`;
  a.classList.add('on'); document.body.classList.add('locked');
  setTimeout(() => a.querySelector('input')?.focus(), 50);
}
function hideAuth() { $('#auth').classList.remove('on'); $('#auth').innerHTML = ''; document.body.classList.remove('locked'); }
document.addEventListener('submit', async e => {
  const f = e.target; if (f.id !== 'af') return; e.preventDefault();
  const v = form(f), m = $('#amsg'), btn = f.querySelector('button[type=submit]'); btn.disabled = true; m.textContent = ''; m.className = 'amsg';
  const say = (t, ok) => { m.textContent = t; m.className = 'amsg' + (ok ? ' ok' : ''); };
  try {
    if (f.dataset.mode === 'login') { const { error } = await S.sb.auth.signInWithPassword({ email: loginEmail(v.email), password: v.password }); if (error) throw error; }
    if (f.dataset.mode === 'signup') {
      if (isUsernameLogin(v.email)) throw new Error('Use a real email address.');
      try { if (v.code) localStorage.setItem('pe-setup-code', v.code.trim().toUpperCase()); } catch { }
      const { data, error } = await S.sb.auth.signUp({ email: v.email, password: v.password, options: { data: { name: v.name }, emailRedirectTo: location.origin + location.pathname } }); if (error) throw error;
      if (!data.session) say('Check your email and click the confirmation link — it brings you back here to sign in. Use this same device so the setup code is remembered.', 1);
    }
    if (f.dataset.mode === 'forgot' && (!v.email.includes('@') || isUsernameLogin(v.email))) throw new Error('Usernames can’t get a reset email. Ask M&P Developers to reset your password.');
    if (f.dataset.mode === 'forgot') { const { error } = await S.sb.auth.resetPasswordForEmail(v.email, { redirectTo: location.origin + location.pathname }); if (error) throw error; say('If that email has a login, a reset link is on its way.', 1); }
    if (f.dataset.mode === 'claim') { const { data, error } = await S.sb.rpc('pe_claim_admin', { setup_code: v.code.trim().toUpperCase() }); if (error) throw error; if (data !== 'admin') throw new Error('That code is not right, or an admin already exists.'); S.mode = 'starting'; S.session = null; const r = await S.sb.auth.getSession(); handleAuth('SIGNED_IN', r.data.session); }
    if (f.dataset.mode === 'newpass') { const { error } = await S.sb.auth.updateUser({ password: v.password, data: { must_change: false } }); if (error) throw error; history.replaceState(null, '', location.pathname); S.mode = 'starting'; S.session = null; const { data } = await S.sb.auth.getSession(); handleAuth('SIGNED_IN', data.session); }
  } catch (err) { say(/invalid login/i.test(err.message) ? 'That username or email and password don’t match.' : /not confirmed/i.test(err.message) ? 'Confirm your email first — check your inbox for the link.' : err.message); }
  btn.disabled = false;
});
document.addEventListener('click', async e => {
  const eye = e.target.closest('[data-eye]'); if (eye) { const i = eye.previousElementSibling; i.type = i.type === 'password' ? 'text' : 'password'; return; }
  const b = e.target.closest('[data-auth]'); if (!b) return; e.preventDefault();
  const k = b.dataset.auth;
  if (k === 'reload') { location.reload(); return; }
  if (k === 'signout') { await S.sb.auth.signOut(); return; }
  if (k === 'refresh') { const { data } = await S.sb.auth.getSession(); S.mode = 'starting'; S.session = null; handleAuth('SIGNED_IN', data.session); return; }
  showAuth(k);
});
