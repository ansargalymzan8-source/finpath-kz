// Supabase клиенті (кітапханасыз): кіру, прогресті синхрондау, сыныптар.
// anon кілті ашық болуға арналған; қорғау деректер қорындағы RLS ережелерімен жасалады.
(() => {
  'use strict';

  const URL_BASE = 'https://gvidiziqefruxnfyyfdg.supabase.co';
  const ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd2aWRpemlxZWZydXhuZnl5ZmRnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4MDgwOTksImV4cCI6MjExMjM4NDA5OX0.Hy_LUNZhtQS1A5Ypq2epVi98PjBLsOWntc0QeNG7uFg';
  const SESSION_KEY = 'finpath-cloud-session-v1';
  const emailFor = (username) => `${username.toLowerCase()}@finpath.local`;

  let session = null;
  try {
    session = JSON.parse(window.localStorage.getItem(SESSION_KEY) || 'null');
  } catch {
    session = null;
  }

  const saveSession = (value) => {
    session = value;
    if (value) window.localStorage.setItem(SESSION_KEY, JSON.stringify(value));
    else window.localStorage.removeItem(SESSION_KEY);
  };

  const fromAuthResponse = (data, username) => ({
    username: username.toLowerCase(),
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    expires_at: Date.now() + (data.expires_in || 3600) * 1000,
    user_id: data.user && data.user.id
  });

  async function authRequest(path, body) {
    const response = await fetch(`${URL_BASE}/auth/v1/${path}`, {
      method: 'POST',
      headers: { apikey: ANON_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const message = String(data.msg || data.error_description || data.message || data.error || response.status);
      const error = new Error(message);
      error.status = response.status;
      throw error;
    }
    return data;
  }

  async function refreshIfNeeded() {
    if (!session) throw new Error('Бұлтқа кірілмеген');
    if (session.expires_at - Date.now() > 60000) return;
    try {
      saveSession(fromAuthResponse(await authRequest('token?grant_type=refresh_token', { refresh_token: session.refresh_token }), session.username || ''));
    } catch (error) {
      saveSession(null);
      throw error;
    }
  }

  async function api(path, { method = 'GET', body, prefer } = {}) {
    await refreshIfNeeded();
    const headers = { apikey: ANON_KEY, Authorization: `Bearer ${session.access_token}`, 'Content-Type': 'application/json' };
    if (prefer) headers.Prefer = prefer;
    const response = await fetch(`${URL_BASE}/rest/v1/${path}`, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
    const text = await response.text();
    const data = text ? JSON.parse(text) : null;
    if (!response.ok) throw new Error((data && (data.message || data.hint)) || `HTTP ${response.status}`);
    return data;
  }

  async function signUp(username, password, displayName) {
    saveSession(null);
    const data = await authRequest('signup', { email: emailFor(username), password, data: { username, display_name: displayName } });
    if (!data.access_token) throw new Error('Supabase-те «Confirm email» өшірілмеген');
    saveSession(fromAuthResponse(data, username));
    await api('profiles', { method: 'POST', body: { id: session.user_id, username: username.toLowerCase(), display_name: displayName } });
  }

  async function signIn(username, password) {
    saveSession(null);
    saveSession(fromAuthResponse(await authRequest('token?grant_type=password', { email: emailFor(username), password }), username));
  }

  // Бар болса кіреді, жоқ болса тіркейді (ескі жергілікті аккаунттарды бұлтқа көшіру үшін).
  async function connect(username, password, displayName) {
    try {
      await signIn(username, password);
    } catch (error) {
      if (error.status !== 400) throw error;
      await signUp(username, password, displayName);
    }
    const profiles = await api(`profiles?id=eq.${session.user_id}&select=*`);
    if (!profiles.length) {
      await api('profiles', { method: 'POST', body: { id: session.user_id, username: username.toLowerCase(), display_name: displayName } });
    }
    return profile();
  }

  async function profile() {
    const rows = await api(`profiles?id=eq.${session.user_id}&select=*`);
    return rows[0] || null;
  }

  async function updateProfile(fields) {
    await api(`profiles?id=eq.${session.user_id}`, { method: 'PATCH', body: fields });
  }

  async function changePassword(password) {
    await refreshIfNeeded();
    const response = await fetch(`${URL_BASE}/auth/v1/user`, {
      method: 'PUT',
      headers: { apikey: ANON_KEY, Authorization: `Bearer ${session.access_token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ password })
    });
    if (!response.ok) throw new Error('Бұлттағы құпиясөз жаңартылмады');
  }

  async function pullProgress() {
    const rows = await api(`progress?user_id=eq.${session.user_id}&select=*`);
    return rows[0] || null;
  }

  async function pushProgress(snapshot) {
    await api('progress', {
      method: 'POST',
      body: { user_id: session.user_id, ...snapshot, updated_at: new Date().toISOString() },
      prefer: 'resolution=merge-duplicates'
    });
  }

  const rpc = (name, args) => api(`rpc/${name}`, { method: 'POST', body: args });

  async function myClasses() {
    return api('classes?select=id,name,code,teacher_id,created_at&order=created_at.asc');
  }

  async function roster(classId) {
    return api(`class_members?class_id=eq.${classId}&select=joined_at,student:profiles(id,username,display_name,progress(xp,modules_done,stars,daily_done,game_best,updated_at,data))`);
  }

  async function deleteMe() {
    await rpc('delete_me', {});
    saveSession(null);
  }

  window.FinPathCloud = Object.freeze({
    isConnected: () => Boolean(session),
    // Сессия тек өз логині үшін жарамды: басқа адамның атынан жазуға жол бермейміз.
    isConnectedAs: (username) => Boolean(session && username && session.username === String(username).toLowerCase()),
    connect,
    signIn,
    signOut: () => saveSession(null),
    profile,
    updateProfile,
    changePassword,
    pullProgress,
    pushProgress,
    createClass: (name) => rpc('create_class', { p_name: name }),
    joinClass: (code) => rpc('join_class', { p_code: code }),
    leaveClass: (classId) => api(`class_members?class_id=eq.${classId}&student_id=eq.${session.user_id}`, { method: 'DELETE' }),
    deleteClass: (classId) => api(`classes?id=eq.${classId}`, { method: 'DELETE' }),
    myClasses,
    roster,
    sendMessage: (classId, recipientId, body) => api('messages', { method: 'POST', body: { class_id: classId, sender_id: session.user_id, recipient_id: recipientId, body } }),
    sentMessages: (recipientId) => api(`messages?recipient_id=eq.${recipientId}&sender_id=eq.${session.user_id}&select=id,body,created_at,read_at&order=created_at.desc&limit=20`),
    inbox: () => api(`messages?recipient_id=eq.${session.user_id}&select=id,body,created_at,read_at&order=created_at.desc&limit=20`),
    markRead: (id) => api(`messages?id=eq.${id}`, { method: 'PATCH', body: { read_at: new Date().toISOString() } }),
    deleteMe,
    userId: () => session && session.user_id
  });
})();
