// Module ID: 14295
// Function ID: 14296
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 14296, 14297, 6051, 7052, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 14295 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6051 */;
import react_native from "react-native" /* 7052 */;
import _modDef14296 from "module_14296" /* 14296 */;
import _modDef14297 from "module_14297" /* 14297 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14296 };
obj[1] = obj2;
obj[2] = { uri: _modDef14296 };
({ uri: _modDef14296 });
obj[3] = { uri: _modDef14297 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef14297 });
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesBoostingImage.tsx");

export function PremiumFeaturesBoostingImage(arg0) {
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
