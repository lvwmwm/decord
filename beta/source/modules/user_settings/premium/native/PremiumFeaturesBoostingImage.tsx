// Module ID: 14527
// Function ID: 14528
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 14528, 14529, 6119, 7120, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 14527 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6119 */;
import react_native from "react-native" /* 7120 */;
import _modDef14528 from "module_14528" /* 14528 */;
import _modDef14529 from "module_14529" /* 14529 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14528 };
obj[1] = obj2;
obj[2] = { uri: _modDef14528 };
({ uri: _modDef14528 });
obj[3] = { uri: _modDef14529 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef14529 });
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
