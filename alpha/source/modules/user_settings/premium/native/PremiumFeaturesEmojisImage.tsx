// Module ID: 14615
// Function ID: 14616
// Name: PremiumFeaturesEmojisImage
// Dependencies: [19, 21, 14616, 14617, 6122, 7123, 2]
// Exports: PremiumFeaturesEmojisImage

// Module 14615 (PremiumFeaturesEmojisImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef14616 from "module_14616" /* 14616 */;
import _modDef14617 from "module_14617" /* 14617 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14616 };
obj[1] = obj2;
obj[2] = { uri: _modDef14616 };
({ uri: _modDef14616 });
obj[3] = { uri: _modDef14617 };
let closure_5 = { width: 314, height: 195 };
({ uri: _modDef14617 });
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesEmojisImage.tsx");

export function PremiumFeaturesEmojisImage(arg0) {
  let items;
  let obj2;
  let resizeMode;
  let style;
  ({ resizeMode, style } = arg0);
  obj = { fadeDuration: 0, source: obj2.getAssetSource(obj), style: items, resizeMode };
  FastImageDefault;
  obj2 = react_native;
  items = [closure_5, style];
  return <tmp fadeDuration={0} source={obj2.getAssetSource(obj)} style={items} resizeMode={resizeMode} />;
}
