// Module ID: 14410
// Function ID: 14411
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 14411, 14412, 6023, 7024, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 14410 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef14411 from "module_14411" /* 14411 */;
import _modDef14412 from "module_14412" /* 14412 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14411 };
obj[1] = obj2;
obj[2] = { uri: _modDef14411 };
({ uri: _modDef14411 });
obj[3] = { uri: _modDef14412 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef14412 });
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
