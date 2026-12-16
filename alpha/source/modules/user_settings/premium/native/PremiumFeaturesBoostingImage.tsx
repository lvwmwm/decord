// Module ID: 14229
// Function ID: 14230
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 14230, 14231, 6027, 7027, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 14229 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native from "react-native" /* 7027 */;
import _modDef14230 from "module_14230" /* 14230 */;
import _modDef14231 from "module_14231" /* 14231 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14230 };
obj[1] = obj2;
obj[2] = { uri: _modDef14230 };
({ uri: _modDef14230 });
obj[3] = { uri: _modDef14231 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef14231 });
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
