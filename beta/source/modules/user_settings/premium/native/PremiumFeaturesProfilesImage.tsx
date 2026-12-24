// Module ID: 14524
// Function ID: 14525
// Name: PremiumFeaturesProfilesImage
// Dependencies: [19, 21, 14525, 14526, 6119, 7120, 2]
// Exports: PremiumFeaturesProfilesImage

// Module 14524 (PremiumFeaturesProfilesImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6119 */;
import react_native from "react-native" /* 7120 */;
import _modDef14525 from "module_14525" /* 14525 */;
import _modDef14526 from "module_14526" /* 14526 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14525 };
obj[1] = obj2;
obj[2] = { uri: _modDef14525 };
({ uri: _modDef14525 });
obj[3] = { uri: _modDef14526 };
let closure_5 = { width: 285, height: 177 };
({ uri: _modDef14526 });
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
