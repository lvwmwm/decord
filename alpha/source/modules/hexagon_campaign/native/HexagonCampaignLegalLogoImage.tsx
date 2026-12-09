// Module ID: 17352
// Function ID: 17353
// Name: HexagonCampaignLegalLogoImage
// Dependencies: [19, 21, 17353, 17354, 5921, 6917, 2]
// Exports: HexagonCampaignLegalLogoImage

// Module 17352 (HexagonCampaignLegalLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5921 */;
import react_native from "react-native" /* 6917 */;
import _modDef17353 from "module_17353" /* 17353 */;
import _modDef17354 from "module_17354" /* 17354 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17353 };
obj[1] = obj2;
obj[2] = { uri: _modDef17353 };
({ uri: _modDef17353 });
obj[3] = { uri: _modDef17354 };
let closure_5 = { width: 32, height: 32 };
({ uri: _modDef17354 });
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
