const AuthService = require('../services/Auth');

const authController = {
  /**
   * Get all events
   */
  getNonce: async (req, res) => {
    const { address } = req.params;

    try {
      return res.json(await AuthService.getNonce(address));
    } catch (error) {
      console.error('Error getting auth:', error);
      res.status(500).json({ error: error.message });
    }

  },

  /**
   * Authenticate user signed nonce message
   */
  doAuth: async (req, res) => {
    try {
      const { message, signature } = req.body;

      const auth = await AuthService.doAuth(message, signature);

      res.json(auth);
    } catch (error) {
      console.error('Error authenticating:', error);
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = authController;
