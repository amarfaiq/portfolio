// GitHub login helper for the admin page. Paste this whole file into a Cloudflare Worker.
// Settings it needs (Worker > Settings > Variables and Secrets):
//   GITHUB_CLIENT_ID      your GitHub OAuth app Client ID   (plain text)
//   GITHUB_CLIENT_SECRET  your GitHub OAuth app secret      (type: Secret)
//   ALLOWED_USER          your GitHub username, e.g. amarfaiqco-logodesigner
//   ALLOWED_ORIGIN        your site address, e.g. https://www.amarfaiq.com  (no trailing slash)
// Only ALLOWED_USER can get a token, and the token is only handed to ALLOWED_ORIGIN.

const GH = 'https://github.com';

function page(body, status) {
  return new Response('<!doctype html><meta charset="utf-8"><title>Login</title><body style="font:16px system-ui;padding:2rem">' + body, {
    status: status || 200,
    headers: { 'content-type': 'text/html;charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' }
  });
}
function rand() { var a = new Uint8Array(16); crypto.getRandomValues(a); return Array.from(a, function (b) { return b.toString(16).padStart(2, '0'); }).join(''); }
function cookie(req, name) { var m = (req.headers.get('cookie') || '').match(new RegExp('(?:^|; )' + name + '=([^;]*)')); return m ? m[1] : ''; }
function result(env, status, payload) {
  var msg = 'authorization:github:' + status + ':' + JSON.stringify(payload);
  var origin = JSON.stringify(env.ALLOWED_ORIGIN);
  return page('<p>' + (status === 'success' ? 'Logged in. You can close this window.' : 'Login failed. You can close this window.') + '</p><script>' +
    '(function(){var o=' + origin + ',m=' + JSON.stringify(msg) + ';' +
    'function r(e){if(e.origin!==o)return;window.opener.postMessage(m,e.origin);window.removeEventListener("message",r);}' +
    'window.addEventListener("message",r);window.opener&&window.opener.postMessage("authorizing:github",o);})();</script>', 200);
}

export default {
  async fetch(request, env) {
    var url = new URL(request.url);
    if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET || !env.ALLOWED_USER || !env.ALLOWED_ORIGIN) return page('<p>This login helper is not set up yet.</p>', 500);

    if (url.pathname === '/auth') {
      var state = rand();
      var dest = GH + '/login/oauth/authorize?' + new URLSearchParams({
        client_id: env.GITHUB_CLIENT_ID, scope: 'public_repo', state: state,
        redirect_uri: url.origin + '/callback', allow_signup: 'false'
      });
      return new Response(null, { status: 302, headers: { location: dest, 'set-cookie': 'af_state=' + state + '; Max-Age=600; Path=/; HttpOnly; Secure; SameSite=Lax', 'cache-control': 'no-store' } });
    }

    if (url.pathname === '/callback') {
      var code = url.searchParams.get('code'), st = url.searchParams.get('state');
      if (!code || !st || st !== cookie(request, 'af_state')) return result(env, 'error', { message: 'Login session expired. Try again.' });
      var tr = await fetch(GH + '/login/oauth/access_token', {
        method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET, code: code, redirect_uri: url.origin + '/callback' })
      });
      var tj = await tr.json().catch(function () { return {}; });
      if (!tj.access_token) return result(env, 'error', { message: 'GitHub did not accept the login.' });
      var ur = await fetch('https://api.github.com/user', { headers: { authorization: 'Bearer ' + tj.access_token, 'user-agent': 'amarfaiq-admin-login', accept: 'application/vnd.github+json' } });
      var uj = await ur.json().catch(function () { return {}; });
      if (!uj.login || uj.login.toLowerCase() !== String(env.ALLOWED_USER).toLowerCase()) return result(env, 'error', { message: 'This GitHub account is not allowed.' });
      return result(env, 'success', { token: tj.access_token, provider: 'github' });
    }

    return page('<p>Login helper for the admin page.</p>');
  }
};
