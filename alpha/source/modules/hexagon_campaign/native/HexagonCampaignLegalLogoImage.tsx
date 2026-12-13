// Module ID: 17457
// Function ID: 17458
// Name: HexagonCampaignLegalLogoImage
// Dependencies: [19, 21, 17458, 17459, 5958, 6957, 2]
// Exports: HexagonCampaignLegalLogoImage

// Module 17457 (HexagonCampaignLegalLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6957 */;
import _modDef17458 from "module_17458" /* 17458 */;
import _modDef17459 from "module_17459" /* 17459 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17458 };
obj[1] = obj2;
obj[2] = { uri: _modDef17458 };
({ uri: _modDef17458 });
obj[3] = { uri: _modDef17459 };
let closure_5 = { width: 32, height: 32 };
({ uri: _modDef17459 });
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
