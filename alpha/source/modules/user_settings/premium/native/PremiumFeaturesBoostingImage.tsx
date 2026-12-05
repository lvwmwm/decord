// Module ID: 13928
// Function ID: 13929
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 13929, 13930, 5930, 6926, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 13928 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5930 */;
import react_native from "react-native" /* 6926 */;
import _modDef13929 from "module_13929" /* 13929 */;
import _modDef13930 from "module_13930" /* 13930 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13929 };
obj[1] = obj2;
obj[2] = { uri: _modDef13929 };
({ uri: _modDef13929 });
obj[3] = { uri: _modDef13930 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef13930 });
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
