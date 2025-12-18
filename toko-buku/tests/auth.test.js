const { validateRegister, validateLogin } = require("../js/auth");

test("Register berhasil", () => {
  expect(validateRegister("bintang", "123", "123")).toBe("OK");
});

test("Register gagal (password beda)", () => {
  expect(validateRegister("bintang", "123", "456")).toBe("MISMATCH");
});

test("Register gagal (kosong)", () => {
  expect(validateRegister("", "", "")).toBe("EMPTY");
});

test("Login berhasil", () => {
  const users = [{ username: "bintang", password: "123" }];
  expect(validateLogin(users, "bintang", "123")).toBe("LOGIN_OK");
});

test("Login gagal", () => {
  const users = [{ username: "bintang", password: "123" }];
  expect(validateLogin(users, "salah", "salah")).toBe("LOGIN_FAIL");
});
