// Module ID: 17555
// Function ID: 17556
// Name: HexagonCampaignLegalLogoImage
// Dependencies: [19, 21, 17556, 17557, 6027, 7027, 2]
// Exports: HexagonCampaignLegalLogoImage

// Module 17555 (HexagonCampaignLegalLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native from "react-native" /* 7027 */;
import _modDef17556 from "module_17556" /* 17556 */;
import _modDef17557 from "module_17557" /* 17557 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17556 };
obj[1] = obj2;
obj[2] = { uri: _modDef17556 };
({ uri: _modDef17556 });
obj[3] = { uri: _modDef17557 };
let closure_5 = { width: 32, height: 32 };
({ uri: _modDef17557 });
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
