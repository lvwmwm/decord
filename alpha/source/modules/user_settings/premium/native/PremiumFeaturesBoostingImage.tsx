// Module ID: 13991
// Function ID: 13992
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 13992, 13993, 5903, 6899, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 13991 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5903 */;
import react_native from "react-native" /* 6899 */;
import _modDef13992 from "module_13992" /* 13992 */;
import _modDef13993 from "module_13993" /* 13993 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13992 };
obj[1] = obj2;
obj[2] = { uri: _modDef13992 };
({ uri: _modDef13992 });
obj[3] = { uri: _modDef13993 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef13993 });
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
