// Module ID: 18020
// Function ID: 18021
// Name: HexagonCampaignLegalLogoImage
// Dependencies: [19, 21, 18021, 18022, 6122, 7123, 2]
// Exports: HexagonCampaignLegalLogoImage

// Module 18020 (HexagonCampaignLegalLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef18021 from "module_18021" /* 18021 */;
import _modDef18022 from "module_18022" /* 18022 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef18021 };
obj[1] = obj2;
obj[2] = { uri: _modDef18021 };
({ uri: _modDef18021 });
obj[3] = { uri: _modDef18022 };
let closure_5 = { width: 32, height: 32 };
({ uri: _modDef18022 });
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/HexagonCampaignLegalLogoImage.tsx");

export function HexagonCampaignLegalLogoImage(arg0) {
  let accessible;
  let items;
  let obj2;
  let resizeMode;
  let style;
  ({ accessible, resizeMode, style } = arg0);
  obj = { accessible, fadeDuration: 0, source: obj2.getAssetSource(obj), style: items, resizeMode };
  FastImageDefault;
  obj2 = react_native;
  items = [closure_5, style];
  return <tmp accessible={accessible} fadeDuration={0} source={obj2.getAssetSource(obj)} style={items} resizeMode={resizeMode} />;
}
