// Module ID: 17891
// Function ID: 17892
// Name: HexagonCampaignLegalLogoImage
// Dependencies: [19, 21, 17892, 17893, 6121, 7122, 2]
// Exports: HexagonCampaignLegalLogoImage

// Module 17891 (HexagonCampaignLegalLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef17892 from "module_17892" /* 17892 */;
import _modDef17893 from "module_17893" /* 17893 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17892 };
obj[1] = obj2;
obj[2] = { uri: _modDef17892 };
({ uri: _modDef17892 });
obj[3] = { uri: _modDef17893 };
let closure_5 = { width: 32, height: 32 };
({ uri: _modDef17893 });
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
