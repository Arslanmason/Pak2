#!/bin/bash
find src -type f \( -name "*.ts" -o -name "*.tsx" \) -print0 | xargs -0 sed -i \
  -e 's/hero_shipyard_1786380643118.jpg/ng_hero_shipyard_1786452985274.jpg/g' \
  -e 's/ship_repair_1786380671892.jpg/ng_ship_repair_1786452997284.jpg/g' \
  -e 's/shipbuilding_1786380683447.jpg/ng_shipbuilding_1786453034562.jpg/g' \
  -e 's/marine_engineer_1786380725254.jpg/ng_marine_engineer_1786453008932.jpg/g' \
  -e 's/marine_inspection_1786380736946.jpg/ng_marine_inspection_1786453050489.jpg/g' \
  -e 's/marine_consultancy_1786380752424.jpg/ng_marine_consultancy_1786453020842.jpg/g' \
  -e 's/vessel_acquisition_1786380764178.jpg/ng_vessel_acquisition_1786453117640.jpg/g' \
  -e 's/tanker_ship_1786380711264.jpg/ng_tanker_vessel_1786453065812.jpg/g' \
  -e 's/tugboats_barges_1786380823163.jpg/ng_tugboat_1786453144637.jpg/g' \
  -e 's/yacht_repair_1786380695447.jpg/ng_yacht_repair_1786453132208.jpg/g' \
  -e 's/founder_avatar_1786380953473.jpg/ng_ceo_portrait_1786453080326.jpg/g' \
  -e 's/coastal_marine_1786380799067.jpg/ng_hero_shipyard_1786452985274.jpg/g' \
  -e 's/marine_equipment_1786380778017.jpg/ng_marine_equipment_1786453180622.jpg/g' \
  -e 's/emergency_response_1786380810446.jpg/ng_emergency_response_1786453193927.jpg/g'

echo "Replacement complete."
