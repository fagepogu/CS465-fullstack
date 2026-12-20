const cookie = 'travlr_session';

async function api(req, path, body) {
  const token = req.cookies[cookie];
  const headers = { Accept: 'application/json' };
  if (token) headers.Authorization = 'Bearer ' + token;
  if (body) headers['Content-Type'] = 'application/json';
  const response = await fetch('http://127.0.0.1:' + req.socket.localPort + '/api' + path, {
    method: body ? 'POST' : 'GET',
    headers,
    body: body && JSON.stringify(body)
  });
  const data = await response.json();
  if (!response.ok) throw Object.assign(new Error(data.message), { status: response.status });
  return data;
}

function authPage(req, res, status = 200, error) {
  const signup = req.path === '/signup';
  return res.status(status).render('account', {
    title: signup ? 'Sign Up' : 'Login', signup, error
  });
}

async function signIn(req, res) {
  const { name, email, password, confirmation } = req.body;
  const signup = req.path === '/signup';
  if (signup && password !== confirmation) {
    return authPage(req, res, 400, 'Passwords must match.');
  }
  try {
    const { token } = await api(req, signup ? '/register' : '/login', { name, email, password });
    res.cookie(cookie, token, { httpOnly: true, sameSite: 'strict', secure: req.secure, maxAge: 3600000 });
    return res.redirect(303, '/travel');
  } catch (error) {
    return authPage(req, res, error.status ?? 500, error.message);
  }
}

function logout(req, res) {
  res.clearCookie(cookie);
  return res.redirect(303, '/');
}

module.exports = { authPage, signIn, logout };