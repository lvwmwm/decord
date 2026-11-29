// Module ID: 16635
// Function ID: 16636
// Name: HexagonCampaignLogoImage
// Dependencies: [19, 21, 16636, 16637, 5730, 7261, 2]
// Exports: HexagonCampaignLogoImage

// Module 16635 (HexagonCampaignLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5730 */;
import react_native from "react-native" /* 7261 */;
import _modDef16636 from "module_16636" /* 16636 */;
import _modDef16637 from "module_16637" /* 16637 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef16636 };
obj[1] = obj2;
obj[2] = { uri: _modDef16636 };
({ uri: _modDef16636 });
obj[3] = { uri: _modDef16637 };
let closure_5 = { width: 88, height: 88 };
({ uri: _modDef16637 });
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
