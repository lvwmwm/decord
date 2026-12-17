// Module ID: 14264
// Function ID: 14265
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 14265, 14266, 6042, 7042, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 14264 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6042 */;
import react_native from "react-native" /* 7042 */;
import _modDef14265 from "module_14265" /* 14265 */;
import _modDef14266 from "module_14266" /* 14266 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14265 };
obj[1] = obj2;
obj[2] = { uri: _modDef14265 };
({ uri: _modDef14265 });
obj[3] = { uri: _modDef14266 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef14266 });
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
