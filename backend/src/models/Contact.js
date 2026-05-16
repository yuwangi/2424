const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Contact = sequelize.define('Contact', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    comment: '姓名'
  },
  email: {
    type: DataTypes.STRING,
    comment: '邮箱'
  },
  message: {
    type: DataTypes.TEXT,
    comment: '留言内容'
  },
  status: {
    type: DataTypes.ENUM('new', 'read', 'archived'),
    defaultValue: 'new',
    comment: '状态'
  }
});

module.exports = Contact;
