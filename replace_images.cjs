const fs = require('fs');
const path = require('path');

const replacements = {
  'ng_hero_shipyard_1786452985274.jpg': 'ng_hero_shipyard_new_1786694902043.jpg',
  'ng_ship_repair_1786452997284.jpg': 'ng_ship_repair_new_1786694917519.jpg',
  'ng_shipbuilding_1786453034562.jpg': 'ng_shipbuilding_new_1786694928537.jpg',
  'ng_marine_engineer_1786453008932.jpg': 'ng_marine_engineer_new_1786694938022.jpg',
  'ng_tanker_vessel_1786453065812.jpg': 'ng_tanker_vessel_new_1786694945713.jpg',
  'ng_yacht_repair_1786453132208.jpg': 'ng_yacht_repair_new_1786694955604.jpg',
  'ng_marine_inspection_1786453050489.jpg': 'ng_marine_inspection_new_1786694965189.jpg',
  'ng_marine_consultancy_1786453020842.jpg': 'ng_marine_consultancy_new_1786694979920.jpg',
  'ng_vessel_acquisition_1786453117640.jpg': 'ng_vessel_acquisition_new_1786694988789.jpg',
  'ng_ceo_portrait_1786453080326.jpg': 'ng_ceo_portrait_new_1786694998393.jpg',
  'ng_tugboat_1786453144637.jpg': 'ng_tugboat_new_1786695010037.jpg',
  'ng_marine_equipment_1786453180622.jpg': 'ng_marine_equipment_new_1786695021930.jpg',
  'ng_emergency_response_1786453193927.jpg': 'ng_emergency_response_new_1786695033420.jpg'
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
