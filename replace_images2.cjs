const fs = require('fs');
const path = require('path');

const replacements = {
  'ng_hero_shipyard_new_1786694902043.jpg': 'v2_ng_hero_shipyard_1786695110906.jpg',
  'ng_ship_repair_new_1786694917519.jpg': 'v2_ng_ship_repair_1786695123405.jpg',
  'ng_shipbuilding_new_1786694928537.jpg': 'v2_ng_shipbuilding_1786695134348.jpg',
  'ng_marine_engineer_new_1786694938022.jpg': 'v2_ng_marine_engineer_1786695145035.jpg',
  'ng_tanker_vessel_new_1786694945713.jpg': 'v2_ng_tanker_vessel_1786695157484.jpg',
  'ng_yacht_repair_new_1786694955604.jpg': 'v2_ng_yacht_repair_1786695168014.jpg',
  'ng_marine_inspection_new_1786694965189.jpg': 'v2_ng_marine_inspection_1786695179278.jpg',
  'ng_marine_consultancy_new_1786694979920.jpg': 'v2_ng_marine_consultancy_1786695190773.jpg',
  'ng_vessel_acquisition_new_1786694988789.jpg': 'v2_ng_vessel_acquisition_1786695204400.jpg',
  'ng_ceo_portrait_new_1786694998393.jpg': 'v2_ng_ceo_portrait_1786695214926.jpg',
  'ng_tugboat_new_1786695010037.jpg': 'v2_ng_tugboat_1786695228435.jpg',
  'ng_marine_equipment_new_1786695021930.jpg': 'v2_ng_marine_equipment_1786695240939.jpg',
  'ng_emergency_response_new_1786695033420.jpg': 'v2_ng_emergency_response_1786695250616.jpg'
};

function processDirectory(directory) {
  const files = fs.readdirSync(directory);
  for (const file of files) {
    const fullPath = path.join(directory, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.ts') || fullPath.endsWith('.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let updated = false;
      for (const [oldName, newName] of Object.entries(replacements)) {
        if (content.includes(oldName)) {
          content = content.split(oldName).join(newName);
          updated = true;
        }
      }
      if (updated) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

processDirectory('./src');
console.log('Done replacement.');
