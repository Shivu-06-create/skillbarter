const mongoose = require('mongoose');


const skillSchema = new mongoose.Schema({
user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
type: { type: String, enum: ['offer', 'want'], required: true },
title: { type: String, required: true },
tags: { type: [String], default: [] },
description: { type: String },
durationHours: { type: Number },
location: { type: String },
createdAt: { type: Date, default: Date.now }
});


// text index for search
skillSchema.index({ title: 'text', description: 'text', tags: 'text' });


module.exports = mongoose.model('Skill', skillSchema);