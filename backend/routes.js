const express = require('express');
const router = express.Router();
const Idea = require('./model');
const verifyToken = require('./authMiddleware');

// Protect all routes below with JWT Middleware
router.use(verifyToken);

// Route 1: Add a new idea
router.post('/add', async (req, res) => {
    try {
        const { title, category, description } = req.body;
        const newIdea = new Idea({ 
            title, 
            category, 
            description,
            user: req.user.id // Assign to the logged-in user
        });
        await newIdea.save();
        res.status(201).json({ message: 'Idea added successfully', idea: newIdea });
    } catch (error) {
        res.status(500).json({ message: 'Error adding idea', error: error.message });
    }
});

// Route 2: Get all ideas for the logged-in user
router.get('/all', async (req, res) => {
    try {
        const ideas = await Idea.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.status(200).json(ideas);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching ideas', error: error.message });
    }
});

// Route 3: Delete an idea by ID
router.delete('/delete/:id', async (req, res) => {
    try {
        const { id } = req.params;
        // Ensure the user owns the idea before deleting
        const idea = await Idea.findOneAndDelete({ _id: id, user: req.user.id });
        
        if (!idea) {
            return res.status(404).json({ message: 'Idea not found or unauthorized to delete.' });
        }
        
        res.status(200).json({ message: 'Idea deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting idea', error: error.message });
    }
});

// Route 4: Analytics Data
router.get('/analytics', async (req, res) => {
    try {
        const ideas = await Idea.find({ user: req.user.id });
        
        const totalIdeas = ideas.length;
        
        // Count ideas per category
        const categoryCounts = {};
        ideas.forEach(idea => {
            categoryCounts[idea.category] = (categoryCounts[idea.category] || 0) + 1;
        });

        res.status(200).json({
            totalIdeas,
            categoryCounts
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching analytics', error: error.message });
    }
});

module.exports = router;
