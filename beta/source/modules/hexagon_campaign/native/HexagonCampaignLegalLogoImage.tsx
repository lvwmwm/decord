// Module ID: 17048
// Function ID: 17049
// Name: HexagonCampaignLegalLogoImage
// Dependencies: [19, 21, 17049, 17050, 5904, 6900, 2]
// Exports: HexagonCampaignLegalLogoImage

// Module 17048 (HexagonCampaignLegalLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5904 */;
import react_native from "react-native" /* 6900 */;
import _modDef17049 from "module_17049" /* 17049 */;
import _modDef17050 from "module_17050" /* 17050 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17049 };
obj[1] = obj2;
obj[2] = { uri: _modDef17049 };
({ uri: _modDef17049 });
obj[3] = { uri: _modDef17050 };
let closure_5 = { width: 32, height: 32 };
({ uri: _modDef17050 });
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
