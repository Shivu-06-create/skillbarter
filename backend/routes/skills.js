const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Skill = require('../models/Skill');


// POST /api/skills - create skill (offer or want)
router.post('/', auth, async (req, res) => {
try {
const { type, title, tags = [], description, durationHours, location } = req.body;
if (!type || !title) return res.status(400).json({ msg: 'Type and title required' });
const skill = new Skill({ user: req.user._id, type, title, tags, description, durationHours, location });
await skill.save();
res.json(skill);
} catch (err) {
console.error(err);
res.status(500).send('Server error');
}
});


// GET /api/skills/mine - get logged-in user's skills
router.get('/mine', auth, async (req, res) => {
try {
const skills = await Skill.find({ user: req.user._id }).sort({ createdAt: -1 });
res.json(skills);
} catch (err) {
console.error(err);
res.status(500).send('Server error');
}
});


// DELETE /api/skills/:id
router.delete('/:id', auth, async (req, res) => {
try {
const skill = await Skill.findById(req.params.id);
if (!skill) return res.status(404).json({ msg: 'Skill not found' });
if (skill.user.toString() !== req.user._id.toString()) return res.status(401).json({ msg: 'Not authorized' });
await skill.remove();
res.json({ msg: 'Skill removed' });
} catch (err) {
console.error(err);
res.status(500).send('Server error');
}
});


module.exports = router;