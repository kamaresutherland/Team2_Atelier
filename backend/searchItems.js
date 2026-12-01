const express = require('express');
const { pool } = require('./db');
const { requireAuth } = require('./auth');

const router = express.Router();

const MAX_SEARCH_LENGTH = 100;

// GET /items/search?q=shirt
// Returns the logged in user's items whose name contains the search text.
router.get('/search', requireAuth, async (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';

  if (q === '') {
    return res.status(400).json({ error: 'Send the search text as ?q=' });
  }
  if (q.length > MAX_SEARCH_LENGTH) {
    return res.status(400).json({ error: `Search text must be ${MAX_SEARCH_LENGTH} characters or fewer` });
  }

  // Escape % and _ so they are searched as normal characters, not wildcards.
  const pattern = `%${q.replace(/[\\%_]/g, '\\$&')}%`;

  try {
    // The join to wardrobe makes sure only the logged in user's items are returned.
    const result = await pool.query(
      `SELECT ci.id, ci.item_name, ci.category, ci.color, ci.size, ci.description,
              ci.status, ci.wear_count, ci.image_url
       FROM clothing_item ci
       JOIN wardrobe w ON ci.wardrobe_id = w.id
       WHERE w.user_id = $1 AND ci.item_name ILIKE $2 ESCAPE '\\'
       ORDER BY ci.item_name ASC, ci.id ASC`,
      [req.userId, pattern]
    );
    res.json({ query: q, count: result.rows.length, items: result.rows });
  } catch (err) {
    console.error('Search items error:', err.message);
    res.status(500).json({ error: 'Something went wrong searching items' });
  }
});

module.exports = router;
