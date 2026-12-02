// Module ID: 16690
// Function ID: 16691
// Name: HexagonCampaignHeroBackgroundImage
// Dependencies: [19, 21, 16691, 16692, 5788, 7319, 2]
// Exports: HexagonCampaignHeroBackgroundImage

// Module 16690 (HexagonCampaignHeroBackgroundImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5788 */;
import react_native from "react-native" /* 7319 */;
import _modDef16691 from "module_16691" /* 16691 */;
import _modDef16692 from "module_16692" /* 16692 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef16691 };
obj[1] = obj2;
obj[2] = { uri: _modDef16691 };
({ uri: _modDef16691 });
obj[3] = { uri: _modDef16692 };
let closure_5 = { width: 448, height: 448 };
({ uri: _modDef16692 });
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
