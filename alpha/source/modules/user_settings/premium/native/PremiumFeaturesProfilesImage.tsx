// Module ID: 14292
// Function ID: 14293
// Name: PremiumFeaturesProfilesImage
// Dependencies: [19, 21, 14293, 14294, 6051, 7052, 2]
// Exports: PremiumFeaturesProfilesImage

// Module 14292 (PremiumFeaturesProfilesImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6051 */;
import react_native from "react-native" /* 7052 */;
import _modDef14293 from "module_14293" /* 14293 */;
import _modDef14294 from "module_14294" /* 14294 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14293 };
obj[1] = obj2;
obj[2] = { uri: _modDef14293 };
({ uri: _modDef14293 });
obj[3] = { uri: _modDef14294 };
let closure_5 = { width: 285, height: 177 };
({ uri: _modDef14294 });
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
