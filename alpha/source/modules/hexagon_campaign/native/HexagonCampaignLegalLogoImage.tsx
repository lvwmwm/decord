// Module ID: 17769
// Function ID: 17770
// Name: HexagonCampaignLegalLogoImage
// Dependencies: [19, 21, 17770, 17771, 6023, 7024, 2]
// Exports: HexagonCampaignLegalLogoImage

// Module 17769 (HexagonCampaignLegalLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef17770 from "module_17770" /* 17770 */;
import _modDef17771 from "module_17771" /* 17771 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17770 };
obj[1] = obj2;
obj[2] = { uri: _modDef17770 };
({ uri: _modDef17770 });
obj[3] = { uri: _modDef17771 };
let closure_5 = { width: 32, height: 32 };
({ uri: _modDef17771 });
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
