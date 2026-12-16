// Module ID: 14037
// Function ID: 14038
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 14038, 14039, 5906, 6902, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 14037 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5906 */;
import react_native from "react-native" /* 6902 */;
import _modDef14038 from "module_14038" /* 14038 */;
import _modDef14039 from "module_14039" /* 14039 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14038 };
obj[1] = obj2;
obj[2] = { uri: _modDef14038 };
({ uri: _modDef14038 });
obj[3] = { uri: _modDef14039 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef14039 });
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
