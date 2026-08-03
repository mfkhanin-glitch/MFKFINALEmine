const fs = require('fs');

const file = 'data/products.json';
if (fs.existsSync(file)) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/"wedding\/designer-shirts"/g, '"wedding/jodhpuri-suits"');
  content = content.replace(/"Designer Shirt No. /g, '"Jodhpuri Suit No. ');
  content = content.replace(/\/images\/wedding-designer-shirt\.jpg/g, '/images/wedding-jodhpuri.jpg');
  fs.writeFileSync(file, content, 'utf8');
  console.log('Successfully updated data/products.json');
}

const remoteFile = 'tmp_remote_products.json';
if (fs.existsSync(remoteFile)) {
  let content = fs.readFileSync(remoteFile, 'utf8');
  content = content.replace(/"wedding\/designer-shirts"/g, '"wedding/jodhpuri-suits"');
  content = content.replace(/"Designer Shirt No. /g, '"Jodhpuri Suit No. ');
  content = content.replace(/\/images\/wedding-designer-shirt\.jpg/g, '/images/wedding-jodhpuri.jpg');
  fs.writeFileSync(remoteFile, content, 'utf8');
  console.log('Successfully updated tmp_remote_products.json');
}
