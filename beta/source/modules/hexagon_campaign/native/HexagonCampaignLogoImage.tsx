// Module ID: 17054
// Function ID: 17055
// Name: HexagonCampaignLogoImage
// Dependencies: [19, 21, 17055, 17056, 5904, 6900, 2]
// Exports: HexagonCampaignLogoImage

// Module 17054 (HexagonCampaignLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5904 */;
import react_native from "react-native" /* 6900 */;
import _modDef17055 from "module_17055" /* 17055 */;
import _modDef17056 from "module_17056" /* 17056 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17055 };
obj[1] = obj2;
obj[2] = { uri: _modDef17055 };
({ uri: _modDef17055 });
obj[3] = { uri: _modDef17056 };
let closure_5 = { width: 88, height: 88 };
({ uri: _modDef17056 });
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
