// Module ID: 14035
// Function ID: 14036
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 14036, 14037, 5904, 6900, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 14035 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5904 */;
import react_native from "react-native" /* 6900 */;
import _modDef14036 from "module_14036" /* 14036 */;
import _modDef14037 from "module_14037" /* 14037 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14036 };
obj[1] = obj2;
obj[2] = { uri: _modDef14036 };
({ uri: _modDef14036 });
obj[3] = { uri: _modDef14037 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef14037 });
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
