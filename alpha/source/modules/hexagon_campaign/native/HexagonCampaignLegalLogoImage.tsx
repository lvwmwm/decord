// Module ID: 17766
// Function ID: 17767
// Name: HexagonCampaignLegalLogoImage
// Dependencies: [19, 21, 17767, 17768, 6023, 7024, 2]
// Exports: HexagonCampaignLegalLogoImage

// Module 17766 (HexagonCampaignLegalLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef17767 from "module_17767" /* 17767 */;
import _modDef17768 from "module_17768" /* 17768 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17767 };
obj[1] = obj2;
obj[2] = { uri: _modDef17767 };
({ uri: _modDef17767 });
obj[3] = { uri: _modDef17768 };
let closure_5 = { width: 32, height: 32 };
({ uri: _modDef17768 });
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
