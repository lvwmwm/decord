// Module ID: 14124
// Function ID: 14125
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 14125, 14126, 5958, 6956, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 14124 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6956 */;
import _modDef14125 from "module_14125" /* 14125 */;
import _modDef14126 from "module_14126" /* 14126 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14125 };
obj[1] = obj2;
obj[2] = { uri: _modDef14125 };
({ uri: _modDef14125 });
obj[3] = { uri: _modDef14126 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef14126 });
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
