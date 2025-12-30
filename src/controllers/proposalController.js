const Proposal = require('../models/Proposal');

const proposalController = {
  /**
   * Get all events
   */
  getAll: async (req, res) => {
    try {
      const {
        limit = 50,
        page = 1
      } = req.query;
      const proposals = await Proposal.find(
        {},
        null,
        {
          sort: { createdAt: -1 },
          limit: parseInt(limit),
          skip: (parseInt(page) - 1) * parseInt(limit)
        }
      );
      const total = await Proposal.countDocuments({});
      res.json({
        success: true,
        data: proposals,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(total / parseInt(limit))
        }
      });
    } catch (error) {
      console.error('Error getting events:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  },

  /**
   * Get event by transaction hash and log index
   */
  getById: async (req, res) => {
    try {
      const { proposalId } = req.params;

      const proposal = await Proposal.findOne(
        { id: parseInt(proposalId)}
      );

      if (!proposal) {
        return res.status(404).json({
          success: false,
          error: 'Proposal not found'
        });
      }

      res.json({
        success: true,
        data: proposal
      });
    } catch (error) {
      console.error('Error getting proposal:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  },

  /**
   * Get voting results for a proposal
   */
  getResults: async (req, res) => {
    try {
      const { proposalId } = req.params;

      const proposal = await Proposal.findOne(
        { id: parseInt(proposalId)}
      );

      if (!proposal) {
        return res.status(404).json({
          success: false,
          error: 'Proposal not found'
        });
      }

      // Extract votes from events
      const votes = proposal.events
        .filter(event => event.type === 'Voted')
        .map(event => ({
          voter: event.voter,
          support: event.vote,
          weight: event.amount,
          timestamp: event.timestamp,
          transactionHash: event.transactionHash
        }));

      // Calculate totals
      const totals = {
        for: proposal.voteCountFor || '0',
        against: proposal.voteCountAgainst || '0',
        neutral: proposal.voteCountNeutral || '0'
      };

      res.json({
        success: true,
        data: {
          proposalId: proposal.id,
          description: proposal.description,
          creator: proposal.owner,
          executed: proposal.executed,
          votes,
          totals
        }
      });
    } catch (error) {
      console.error('Error getting proposal results:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
};

module.exports = proposalController;
