function validateRegister(username, password, password2) {
  if (!username || !password || !password2) {
    return "EMPTY";
  }
  if (password !== password2) {
    return "MISMATCH";
  }
  return "OK";
}

function validateLogin(users, username, password) {
  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    return "LOGIN_OK";
  }
  return "LOGIN_FAIL";
}

module.exports = { validateRegister, validateLogin };
