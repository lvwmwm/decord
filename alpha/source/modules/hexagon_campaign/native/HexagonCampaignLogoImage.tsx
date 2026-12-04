// Module ID: 16924
// Function ID: 16925
// Name: HexagonCampaignLogoImage
// Dependencies: [19, 21, 16925, 16926, 5930, 6924, 2]
// Exports: HexagonCampaignLogoImage

// Module 16924 (HexagonCampaignLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5930 */;
import react_native from "react-native" /* 6924 */;
import _modDef16925 from "module_16925" /* 16925 */;
import _modDef16926 from "module_16926" /* 16926 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef16925 };
obj[1] = obj2;
obj[2] = { uri: _modDef16925 };
({ uri: _modDef16925 });
obj[3] = { uri: _modDef16926 };
let closure_5 = { width: 88, height: 88 };
({ uri: _modDef16926 });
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
