const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Hurghada Tours project...');

// إنشاء هيكل المجلدات إذا لم يكن موجوداً
const directories = [
  'app/components/common',
  'app/components/home', 
  'app/components/tours',
  'app/components/gallery',
  'app/data',
  'public/images/diving',
  'public/images/safari',
  'public/images/snorkeling',
  'public/images/corals-reef',
  'public/images/luxor-trips',
  'public/images/cairo-trips',
  'public/images/other-tours',
  'scripts'
];

directories.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`✅ Created directory: ${dir}`);
  }
});

console.log('🎉 Project setup completed!');
console.log('📝 Next steps:');
console.log('1. Add your images to the public/images folders');
console.log('2. Run: npm install');
console.log('3. Run: npm run dev');
