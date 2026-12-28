// Module ID: 14539
// Function ID: 14540
// Name: PremiumFeaturesProfilesImage
// Dependencies: [19, 21, 14540, 14541, 6121, 7122, 2]
// Exports: PremiumFeaturesProfilesImage

// Module 14539 (PremiumFeaturesProfilesImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef14540 from "module_14540" /* 14540 */;
import _modDef14541 from "module_14541" /* 14541 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14540 };
obj[1] = obj2;
obj[2] = { uri: _modDef14540 };
({ uri: _modDef14540 });
obj[3] = { uri: _modDef14541 };
let closure_5 = { width: 285, height: 177 };
({ uri: _modDef14541 });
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
