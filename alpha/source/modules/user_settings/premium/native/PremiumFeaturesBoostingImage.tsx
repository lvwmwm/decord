// Module ID: 14043
// Function ID: 14044
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 14044, 14045, 5907, 6903, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 14043 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5907 */;
import react_native from "react-native" /* 6903 */;
import _modDef14044 from "module_14044" /* 14044 */;
import _modDef14045 from "module_14045" /* 14045 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14044 };
obj[1] = obj2;
obj[2] = { uri: _modDef14044 };
({ uri: _modDef14044 });
obj[3] = { uri: _modDef14045 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef14045 });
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
