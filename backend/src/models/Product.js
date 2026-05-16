const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Product = sequelize.define('Product', {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
    comment: '产品标题'
  },
  description: {
    type: DataTypes.TEXT,
    comment: '产品描述'
  },
  imageUrl: {
    type: DataTypes.STRING,
    comment: '图片链接'
  },
  videoUrl: {
    type: DataTypes.STRING,
    comment: '视频链接'
  },
  category: {
    type: DataTypes.STRING,
    comment: '分类'
  }
});

module.exports = Product;
