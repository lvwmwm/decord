// Module ID: 17552
// Function ID: 17553
// Name: HexagonCampaignLegalLogoImage
// Dependencies: [19, 21, 17553, 17554, 6027, 7027, 2]
// Exports: HexagonCampaignLegalLogoImage

// Module 17552 (HexagonCampaignLegalLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native from "react-native" /* 7027 */;
import _modDef17553 from "module_17553" /* 17553 */;
import _modDef17554 from "module_17554" /* 17554 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17553 };
obj[1] = obj2;
obj[2] = { uri: _modDef17553 };
({ uri: _modDef17553 });
obj[3] = { uri: _modDef17554 };
let closure_5 = { width: 32, height: 32 };
({ uri: _modDef17554 });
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
