// Module ID: 16918
// Function ID: 16919
// Name: HexagonCampaignLegalLogoImage
// Dependencies: [19, 21, 16919, 16920, 5930, 6924, 2]
// Exports: HexagonCampaignLegalLogoImage

// Module 16918 (HexagonCampaignLegalLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5930 */;
import react_native from "react-native" /* 6924 */;
import _modDef16919 from "module_16919" /* 16919 */;
import _modDef16920 from "module_16920" /* 16920 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef16919 };
obj[1] = obj2;
obj[2] = { uri: _modDef16919 };
({ uri: _modDef16919 });
obj[3] = { uri: _modDef16920 };
let closure_5 = { width: 32, height: 32 };
({ uri: _modDef16920 });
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
