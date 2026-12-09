// Module ID: 17053
// Function ID: 17054
// Name: HexagonCampaignHeroBackgroundImage
// Dependencies: [19, 21, 17054, 17055, 5906, 6902, 2]
// Exports: HexagonCampaignHeroBackgroundImage

// Module 17053 (HexagonCampaignHeroBackgroundImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5906 */;
import react_native from "react-native" /* 6902 */;
import _modDef17054 from "module_17054" /* 17054 */;
import _modDef17055 from "module_17055" /* 17055 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17054 };
obj[1] = obj2;
obj[2] = { uri: _modDef17054 };
({ uri: _modDef17054 });
obj[3] = { uri: _modDef17055 };
let closure_5 = { width: 448, height: 448 };
({ uri: _modDef17055 });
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
