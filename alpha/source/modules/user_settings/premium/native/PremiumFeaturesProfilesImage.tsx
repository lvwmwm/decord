// Module ID: 14261
// Function ID: 14262
// Name: PremiumFeaturesProfilesImage
// Dependencies: [19, 21, 14262, 14263, 6042, 7042, 2]
// Exports: PremiumFeaturesProfilesImage

// Module 14261 (PremiumFeaturesProfilesImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6042 */;
import react_native from "react-native" /* 7042 */;
import _modDef14262 from "module_14262" /* 14262 */;
import _modDef14263 from "module_14263" /* 14263 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14262 };
obj[1] = obj2;
obj[2] = { uri: _modDef14262 };
({ uri: _modDef14262 });
obj[3] = { uri: _modDef14263 };
let closure_5 = { width: 285, height: 177 };
({ uri: _modDef14263 });
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesProfilesImage.tsx");

export function PremiumFeaturesProfilesImage(arg0) {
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
