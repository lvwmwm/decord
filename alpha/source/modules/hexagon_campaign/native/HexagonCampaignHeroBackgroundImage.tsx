// Module ID: 17003
// Function ID: 17004
// Name: HexagonCampaignHeroBackgroundImage
// Dependencies: [19, 21, 17004, 17005, 5903, 6899, 2]
// Exports: HexagonCampaignHeroBackgroundImage

// Module 17003 (HexagonCampaignHeroBackgroundImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5903 */;
import react_native from "react-native" /* 6899 */;
import _modDef17004 from "module_17004" /* 17004 */;
import _modDef17005 from "module_17005" /* 17005 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17004 };
obj[1] = obj2;
obj[2] = { uri: _modDef17004 };
({ uri: _modDef17004 });
obj[3] = { uri: _modDef17005 };
let closure_5 = { width: 448, height: 448 };
({ uri: _modDef17005 });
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
