const express = require('express');
const router = express.Router();
const Skill = require('../models/Skill');


// GET /api/search?tag=React&type=offer&q=react
router.get('/', async (req, res) => {
try {
const { tag, type, q, page = 1, limit = 50 } = req.query;
const filter = {};
if (tag) filter.tags = tag;
if (type) filter.type = type;
if (q) filter.$text = { $search: q };
const skills = await Skill.find(filter).populate('user', 'name email discord contactVisible bio').sort({ createdAt: -1 }).limit(parseInt(limit)).skip((parseInt(page) - 1) * parseInt(limit));
res.json(skills);
} catch (err) {
console.error(err);
res.status(500).send('Server error');
}
});


// GET /api/search/match/:skillId -> find complementary skills
router.get('/match/:skillId', async (req, res) => {
try {
const skill = await Skill.findById(req.params.skillId);
if (!skill) return res.status(404).json({ msg: 'Skill not found' });
const oppositeType = skill.type === 'offer' ? 'want' : 'offer';


const matches = await Skill.aggregate([
{ $match: { _id: { $ne: skill._id }, type: oppositeType, user: { $ne: skill.user } } },
{ $addFields: { commonTagsCount: { $size: { $setIntersection: ['$tags', skill.tags] } } } },
{ $match: { commonTagsCount: { $gt: 0 } } },
{ $sort: { commonTagsCount: -1, createdAt: -1 } },
{ $limit: 20 }
]);


// populate user fields manually
const SkillModel = require('../models/Skill');
const populated = await SkillModel.populate(matches, { path: 'user', select: 'name email discord contactVisible bio' });


res.json(populated);
} catch (err) {
console.error(err);
res.status(500).send('Server error');
}
});


module.exports = router;