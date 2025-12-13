const  AuthModel = require('../models/Auth');
const  SiweMessage  = require('siwe').SiweMessage;

class Auth {
  async getNonce(address) {
    const auth = new AuthModel();
    auth.address = address.toLowerCase();
    auth.nonce = Math.floor(Math.random() * 1000000000000000000);
    return auth;
  }

  async doAuth(message, signature) {
    const msg = new SiweMessage(message);
    const isValid = msg.verify({ signature });
    if (!isValid) {
      throw new Error('Invalid signature');
    }

    const auth = await AuthModel();
    auth.address = msg.address.toLowerCase();
    auth.nonce = msg.nonce;
    auth.authenticated = true;
    await auth.save();

    return auth;
  }
}

module.exports = new Auth;
