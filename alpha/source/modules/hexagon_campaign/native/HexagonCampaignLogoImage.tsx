// Module ID: 17069
// Function ID: 17070
// Name: HexagonCampaignLogoImage
// Dependencies: [19, 21, 17070, 17071, 5907, 6903, 2]
// Exports: HexagonCampaignLogoImage

// Module 17069 (HexagonCampaignLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5907 */;
import react_native from "react-native" /* 6903 */;
import _modDef17070 from "module_17070" /* 17070 */;
import _modDef17071 from "module_17071" /* 17071 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17070 };
obj[1] = obj2;
obj[2] = { uri: _modDef17070 };
({ uri: _modDef17070 });
obj[3] = { uri: _modDef17071 };
let closure_5 = { width: 88, height: 88 };
({ uri: _modDef17071 });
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
