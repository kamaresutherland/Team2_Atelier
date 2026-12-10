const express = require('express');
const { pool } = require('./db');
const { requireAuth } = require('./auth');

const router = express.Router();

const MAX_NAME_LENGTH = 100;

// Looks up the logged in user's profile and how many items are in their closet.
// The LEFT JOINs mean a user with no wardrobe yet still comes back, with 0 items.
async function getProfile(userId) {
  const result = await pool.query(
    `SELECT u.id, u.email, u.name, u.created_at, COUNT(ci.id)::int AS item_count
     FROM users u
     LEFT JOIN wardrobe w ON w.user_id = u.id
     LEFT JOIN clothing_item ci ON ci.wardrobe_id = w.id
     WHERE u.id = $1
     GROUP BY u.id, u.email, u.name, u.created_at`,
    [userId]
  );
  return result.rows[0] || null;
}

// GET /users/me
// Returns the logged in user's name, email, join date and closet size,
// so the Profile and Home pages can show real info instead of placeholders.
router.get('/me', requireAuth, async (req, res) => {
  try {
    const user = await getProfile(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ user });
  } catch (err) {
    console.error('Get profile error:', err);
    res.status(500).json({ error: 'Something went wrong loading the profile' });
  }
});

// PATCH /users/me  -  body: { "name": "Caleb" }
// Changes the logged in user's display name. Email and password can't be changed here.
router.patch('/me', requireAuth, async (req, res) => {
  const name = req.body ? req.body.name : undefined;

  if (typeof name !== 'string') {
    return res.status(400).json({ error: 'Send the new name as text, like {"name": "Caleb"}' });
  }
  const cleaned = name.trim();
  if (cleaned === '') {
    return res.status(400).json({ error: 'Name cannot be empty' });
  }
  if (cleaned.length > MAX_NAME_LENGTH) {
    return res.status(400).json({ error: `Name must be ${MAX_NAME_LENGTH} characters or fewer` });
  }

  try {
    const updated = await pool.query(
      'UPDATE users SET name = $1 WHERE id = $2 RETURNING id',
      [cleaned, req.userId]
    );
    if (updated.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ user: await getProfile(req.userId) });
  } catch (err) {
    console.error('Update profile error:', err);
    res.status(500).json({ error: 'Something went wrong updating the profile' });
  }
});

module.exports = router;