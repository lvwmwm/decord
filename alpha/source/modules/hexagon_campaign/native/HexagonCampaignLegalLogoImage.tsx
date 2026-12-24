// Module ID: 17903
// Function ID: 17904
// Name: HexagonCampaignLegalLogoImage
// Dependencies: [19, 21, 17904, 17905, 6121, 7122, 2]
// Exports: HexagonCampaignLegalLogoImage

// Module 17903 (HexagonCampaignLegalLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef17904 from "module_17904" /* 17904 */;
import _modDef17905 from "module_17905" /* 17905 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17904 };
obj[1] = obj2;
obj[2] = { uri: _modDef17904 };
({ uri: _modDef17904 });
obj[3] = { uri: _modDef17905 };
let closure_5 = { width: 32, height: 32 };
({ uri: _modDef17905 });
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
