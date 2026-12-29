// Module ID: 14603
// Function ID: 14604
// Name: PremiumFeaturesProfilesImage
// Dependencies: [19, 21, 14604, 14605, 6122, 7123, 2]
// Exports: PremiumFeaturesProfilesImage

// Module 14603 (PremiumFeaturesProfilesImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef14604 from "module_14604" /* 14604 */;
import _modDef14605 from "module_14605" /* 14605 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14604 };
obj[1] = obj2;
obj[2] = { uri: _modDef14604 };
({ uri: _modDef14604 });
obj[3] = { uri: _modDef14605 };
let closure_5 = { width: 285, height: 177 };
({ uri: _modDef14605 });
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
