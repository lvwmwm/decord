// Module ID: 16636
// Function ID: 16637
// Name: HexagonCampaignLogoImage
// Dependencies: [19, 21, 16637, 16638, 5731, 7262, 2]
// Exports: HexagonCampaignLogoImage

// Module 16636 (HexagonCampaignLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5731 */;
import react_native from "react-native" /* 7262 */;
import _modDef16637 from "module_16637" /* 16637 */;
import _modDef16638 from "module_16638" /* 16638 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef16637 };
obj[1] = obj2;
obj[2] = { uri: _modDef16637 };
({ uri: _modDef16637 });
obj[3] = { uri: _modDef16638 };
let closure_5 = { width: 88, height: 88 };
({ uri: _modDef16638 });
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/HexagonCampaignLogoImage.tsx");

export function HexagonCampaignLogoImage(arg0) {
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
