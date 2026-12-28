// Module ID: 17912
// Function ID: 17913
// Name: HexagonCampaignLegalLogoImage
// Dependencies: [19, 21, 17913, 17914, 6121, 7122, 2]
// Exports: HexagonCampaignLegalLogoImage

// Module 17912 (HexagonCampaignLegalLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef17913 from "module_17913" /* 17913 */;
import _modDef17914 from "module_17914" /* 17914 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17913 };
obj[1] = obj2;
obj[2] = { uri: _modDef17913 };
({ uri: _modDef17913 });
obj[3] = { uri: _modDef17914 };
let closure_5 = { width: 32, height: 32 };
({ uri: _modDef17914 });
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
