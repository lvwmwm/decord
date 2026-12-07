// Module ID: 17052
// Function ID: 17053
// Name: HexagonCampaignHeroBackgroundImage
// Dependencies: [19, 21, 17053, 17054, 5904, 6900, 2]
// Exports: HexagonCampaignHeroBackgroundImage

// Module 17052 (HexagonCampaignHeroBackgroundImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5904 */;
import react_native from "react-native" /* 6900 */;
import _modDef17053 from "module_17053" /* 17053 */;
import _modDef17054 from "module_17054" /* 17054 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17053 };
obj[1] = obj2;
obj[2] = { uri: _modDef17053 };
({ uri: _modDef17053 });
obj[3] = { uri: _modDef17054 };
let closure_5 = { width: 448, height: 448 };
({ uri: _modDef17054 });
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
