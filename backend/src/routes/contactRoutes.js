const express = require('express');
const router = express.Router();
const logger = require('../utils/logger');
const Contact = require('../models/Contact');

// Submit contact form
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !message) {
      return res.status(400).json({ error: '姓名和留言内容不能为空 (Name and message are required)' });
    }
    const contact = await Contact.create({ name, email, message });
    res.json({ success: true, message: '提交成功', data: contact });
  } catch (err) {
    logger.error('Error submitting contact form: %s', err.message);
    res.status(500).json({ error: '提交失败，请稍后重试 (Submission failed)' });
  }
});

module.exports = router;
