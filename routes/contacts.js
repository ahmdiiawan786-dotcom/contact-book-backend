const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Contact = require('../models/Contact');

// Get all contacts for user, with optional search ?q=term
router.get('/', auth, async (req, res) => {
  try {
    const q = req.query.q;
    const filter = { user: req.user.id };
    if(q) filter.name = { $regex: q, $options: 'i' };
    const contacts = await Contact.find(filter).sort({ createdAt: -1 }); //sort alphabetical
    res.json(contacts);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Add contact
router.post('/', auth, async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const contact = new Contact({ user: req.user.id, name, email, phone });
    await contact.save();
    res.json(contact);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Update
router.put('/:id', auth, async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const updated = await Contact.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { name, email, phone },
      { new: true }
    );
    if(!updated) return res.status(404).json({ msg: 'Not found' });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Delete
router.delete('/:id', auth, async (req, res) => {
  try {
    const removed = await Contact.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if(!removed) return res.status(404).json({ msg: 'Not found' });
    res.json({ msg: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
