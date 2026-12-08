// Module ID: 17066
// Function ID: 17067
// Name: HexagonCampaignHeroBackgroundImage
// Dependencies: [19, 21, 17067, 17068, 5907, 6903, 2]
// Exports: HexagonCampaignHeroBackgroundImage

// Module 17066 (HexagonCampaignHeroBackgroundImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5907 */;
import react_native from "react-native" /* 6903 */;
import _modDef17067 from "module_17067" /* 17067 */;
import _modDef17068 from "module_17068" /* 17068 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17067 };
obj[1] = obj2;
obj[2] = { uri: _modDef17067 };
({ uri: _modDef17067 });
obj[3] = { uri: _modDef17068 };
let closure_5 = { width: 448, height: 448 };
({ uri: _modDef17068 });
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
