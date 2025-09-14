const Buffer = require("safe-buffer").Buffer;
const Keygrip = require("keygrip");
const keys = require("../config");

module.exports = () => {
  const sessionObject = {
    passport: {
      user: id,
    },
  };
  const session = Buffer.from(JSON.stringify(sessionObject)).toString(
    "base64"
  );
  const keygrip = new Keygrip([keys.cookieKey]);
  const sig = keygrip.sign("session=" + session);

  return {session: session, sig: sig}
};
