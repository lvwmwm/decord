// Module ID: 13927
// Function ID: 13928
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 13928, 13929, 5930, 6924, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 13927 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5930 */;
import react_native from "react-native" /* 6924 */;
import _modDef13928 from "module_13928" /* 13928 */;
import _modDef13929 from "module_13929" /* 13929 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13928 };
obj[1] = obj2;
obj[2] = { uri: _modDef13928 };
({ uri: _modDef13928 });
obj[3] = { uri: _modDef13929 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef13929 });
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
