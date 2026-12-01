// Module ID: 16633
// Function ID: 16634
// Name: HexagonCampaignHeroBackgroundImage
// Dependencies: [19, 21, 16634, 16635, 5731, 7262, 2]
// Exports: HexagonCampaignHeroBackgroundImage

// Module 16633 (HexagonCampaignHeroBackgroundImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5731 */;
import react_native from "react-native" /* 7262 */;
import _modDef16634 from "module_16634" /* 16634 */;
import _modDef16635 from "module_16635" /* 16635 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef16634 };
obj[1] = obj2;
obj[2] = { uri: _modDef16634 };
({ uri: _modDef16634 });
obj[3] = { uri: _modDef16635 };
let closure_5 = { width: 448, height: 448 };
({ uri: _modDef16635 });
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
