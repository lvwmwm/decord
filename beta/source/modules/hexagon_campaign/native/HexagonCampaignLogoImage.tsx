// Module ID: 17056
// Function ID: 17057
// Name: HexagonCampaignLogoImage
// Dependencies: [19, 21, 17057, 17058, 5906, 6902, 2]
// Exports: HexagonCampaignLogoImage

// Module 17056 (HexagonCampaignLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5906 */;
import react_native from "react-native" /* 6902 */;
import _modDef17057 from "module_17057" /* 17057 */;
import _modDef17058 from "module_17058" /* 17058 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17057 };
obj[1] = obj2;
obj[2] = { uri: _modDef17057 };
({ uri: _modDef17057 });
obj[3] = { uri: _modDef17058 };
let closure_5 = { width: 88, height: 88 };
({ uri: _modDef17058 });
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
