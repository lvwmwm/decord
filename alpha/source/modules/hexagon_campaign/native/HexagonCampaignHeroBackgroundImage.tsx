// Module ID: 16855
// Function ID: 16856
// Name: HexagonCampaignHeroBackgroundImage
// Dependencies: [19, 21, 16856, 16857, 5866, 6859, 2]
// Exports: HexagonCampaignHeroBackgroundImage

// Module 16855 (HexagonCampaignHeroBackgroundImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5866 */;
import react_native from "react-native" /* 6859 */;
import _modDef16856 from "module_16856" /* 16856 */;
import _modDef16857 from "module_16857" /* 16857 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef16856 };
obj[1] = obj2;
obj[2] = { uri: _modDef16856 };
({ uri: _modDef16856 });
obj[3] = { uri: _modDef16857 };
let closure_5 = { width: 448, height: 448 };
({ uri: _modDef16857 });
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
