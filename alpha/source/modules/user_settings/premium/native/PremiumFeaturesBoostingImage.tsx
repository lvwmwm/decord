// Module ID: 14365
// Function ID: 14366
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 14366, 14367, 6023, 7024, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 14365 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef14366 from "module_14366" /* 14366 */;
import _modDef14367 from "module_14367" /* 14367 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14366 };
obj[1] = obj2;
obj[2] = { uri: _modDef14366 };
({ uri: _modDef14366 });
obj[3] = { uri: _modDef14367 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef14367 });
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
