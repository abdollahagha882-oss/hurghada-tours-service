const fs = require('fs');
const path = require('path');

console.log('🔍 Checking available images...');

const imageFolders = [
  'diving',
  'safari', 
  'snorkeling',
  'corals-reef',
  'luxor-trips',
  'cairo-trips',
  'other-tours'
];

imageFolders.forEach(folder => {
  const folderPath = path.join('public', 'images', folder);
  console.log(`\n📁 ${folder}:`);
  
  if (fs.existsSync(folderPath)) {
    const files = fs.readdirSync(folderPath);
    const imageFiles = files.filter(file => 
      file.match(/\.(jpg|jpeg|png|webp)$/i)
    );
    
    if (imageFiles.length > 0) {
      imageFiles.forEach(file => {
        console.log(`   📸 ${file}`);
      });
    } else {
      console.log('   ❌ No images found');
    }
  } else {
    console.log('   ❌ Folder not found');
  }
});

console.log('\n💡 Tip: Rename your images to 1.jpg, 2.jpg, 3.jpg, etc. for automatic detection');
