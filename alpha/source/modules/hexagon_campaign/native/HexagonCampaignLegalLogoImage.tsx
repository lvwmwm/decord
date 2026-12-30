// Module ID: 17985
// Function ID: 17986
// Name: HexagonCampaignLegalLogoImage
// Dependencies: [19, 21, 17986, 17987, 6122, 7123, 2]
// Exports: HexagonCampaignLegalLogoImage

// Module 17985 (HexagonCampaignLegalLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef17986 from "module_17986" /* 17986 */;
import _modDef17987 from "module_17987" /* 17987 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17986 };
obj[1] = obj2;
obj[2] = { uri: _modDef17986 };
({ uri: _modDef17986 });
obj[3] = { uri: _modDef17987 };
let closure_5 = { width: 32, height: 32 };
({ uri: _modDef17987 });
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
