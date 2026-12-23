// Module ID: 14529
// Function ID: 14530
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 14530, 14531, 6121, 7122, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 14529 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef14530 from "module_14530" /* 14530 */;
import _modDef14531 from "module_14531" /* 14531 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14530 };
obj[1] = obj2;
obj[2] = { uri: _modDef14530 };
({ uri: _modDef14530 });
obj[3] = { uri: _modDef14531 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef14531 });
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
