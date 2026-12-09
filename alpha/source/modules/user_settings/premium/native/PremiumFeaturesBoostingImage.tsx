// Module ID: 14067
// Function ID: 14068
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 14068, 14069, 5921, 6917, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 14067 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5921 */;
import react_native from "react-native" /* 6917 */;
import _modDef14068 from "module_14068" /* 14068 */;
import _modDef14069 from "module_14069" /* 14069 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14068 };
obj[1] = obj2;
obj[2] = { uri: _modDef14068 };
({ uri: _modDef14068 });
obj[3] = { uri: _modDef14069 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef14069 });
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
