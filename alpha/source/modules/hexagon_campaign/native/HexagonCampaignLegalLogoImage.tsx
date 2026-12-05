// Module ID: 17000
// Function ID: 17001
// Name: HexagonCampaignLegalLogoImage
// Dependencies: [19, 21, 17001, 17002, 5903, 6899, 2]
// Exports: HexagonCampaignLegalLogoImage

// Module 17000 (HexagonCampaignLegalLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5903 */;
import react_native from "react-native" /* 6899 */;
import _modDef17001 from "module_17001" /* 17001 */;
import _modDef17002 from "module_17002" /* 17002 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17001 };
obj[1] = obj2;
obj[2] = { uri: _modDef17001 };
({ uri: _modDef17001 });
obj[3] = { uri: _modDef17002 };
let closure_5 = { width: 32, height: 32 };
({ uri: _modDef17002 });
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
