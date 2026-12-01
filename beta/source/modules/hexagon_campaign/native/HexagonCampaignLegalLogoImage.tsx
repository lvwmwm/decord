// Module ID: 16629
// Function ID: 16630
// Name: HexagonCampaignLegalLogoImage
// Dependencies: [19, 21, 16630, 16631, 5731, 7262, 2]
// Exports: HexagonCampaignLegalLogoImage

// Module 16629 (HexagonCampaignLegalLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5731 */;
import react_native from "react-native" /* 7262 */;
import _modDef16630 from "module_16630" /* 16630 */;
import _modDef16631 from "module_16631" /* 16631 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef16630 };
obj[1] = obj2;
obj[2] = { uri: _modDef16630 };
({ uri: _modDef16630 });
obj[3] = { uri: _modDef16631 };
let closure_5 = { width: 32, height: 32 };
({ uri: _modDef16631 });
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
