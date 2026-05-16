const db = require('./config/database');
const Product = require('./models/Product');

const seedData = [
  {
    title: '复古胶片相机',
    description: '经典结构，保存完好，功能正常，摄影爱好者的收藏佳品。',
    imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
    videoUrl: 'https://my-bucket-i0z2qmk-1259428496.cos.ap-beijing.myqcloud.com/71793b63fa2e42d4be81f577f7c68d23.mp4',
    category: '数码'
  },
  {
    title: '智能手表',
    description: '支持多种运动模式，心率监测，长续航，高清显示屏。',
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    category: '数码'
  },
  {
    title: '降噪耳机',
    description: '主动降噪技术，高保真音质，佩戴舒适，长效续航。',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    category: '数码'
  },
];

const seed = async () => {
  try {
    await db.sequelize.sync({ force: true }); // Reset DB
    console.log('Database synced. Seeding data...');

    await Product.bulkCreate(seedData);
    
    console.log('Seeding completed successfully.');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
};

seed();
