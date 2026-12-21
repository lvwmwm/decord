// Module ID: 17774
// Function ID: 17775
// Name: HexagonCampaignLegalLogoImage
// Dependencies: [19, 21, 17775, 17776, 6023, 7024, 2]
// Exports: HexagonCampaignLegalLogoImage

// Module 17774 (HexagonCampaignLegalLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef17775 from "module_17775" /* 17775 */;
import _modDef17776 from "module_17776" /* 17776 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17775 };
obj[1] = obj2;
obj[2] = { uri: _modDef17775 };
({ uri: _modDef17775 });
obj[3] = { uri: _modDef17776 };
let closure_5 = { width: 32, height: 32 };
({ uri: _modDef17776 });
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
