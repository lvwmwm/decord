// Module ID: 17926
// Function ID: 17927
// Name: HexagonCampaignLegalLogoImage
// Dependencies: [19, 21, 17927, 17928, 6122, 7123, 2]
// Exports: HexagonCampaignLegalLogoImage

// Module 17926 (HexagonCampaignLegalLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef17927 from "module_17927" /* 17927 */;
import _modDef17928 from "module_17928" /* 17928 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17927 };
obj[1] = obj2;
obj[2] = { uri: _modDef17927 };
({ uri: _modDef17927 });
obj[3] = { uri: _modDef17928 };
let closure_5 = { width: 32, height: 32 };
({ uri: _modDef17928 });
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
