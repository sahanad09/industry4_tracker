const mongoose = require('mongoose');

// Simple MongoDB schema for Idea
const ideaSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true // Links the idea to the logged-in user
    },
    createdAt: {
        type: Date,
        default: Date.now // Timestamp for analytics
    }
});

module.exports = mongoose.model('Idea', ideaSchema);
