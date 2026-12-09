// Module ID: 17051
// Function ID: 17052
// Name: HexagonCampaignHeroBackgroundImage
// Dependencies: [19, 21, 17052, 17053, 5904, 6900, 2]
// Exports: HexagonCampaignHeroBackgroundImage

// Module 17051 (HexagonCampaignHeroBackgroundImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5904 */;
import react_native from "react-native" /* 6900 */;
import _modDef17052 from "module_17052" /* 17052 */;
import _modDef17053 from "module_17053" /* 17053 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17052 };
obj[1] = obj2;
obj[2] = { uri: _modDef17052 };
({ uri: _modDef17052 });
obj[3] = { uri: _modDef17053 };
let closure_5 = { width: 448, height: 448 };
({ uri: _modDef17053 });
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/HexagonCampaignHeroBackgroundImage.tsx");

export function HexagonCampaignHeroBackgroundImage(arg0) {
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
