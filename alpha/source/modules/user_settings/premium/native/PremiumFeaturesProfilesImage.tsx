// Module ID: 14040
// Function ID: 14041
// Name: PremiumFeaturesProfilesImage
// Dependencies: [19, 21, 14041, 14042, 5907, 6903, 2]
// Exports: PremiumFeaturesProfilesImage

// Module 14040 (PremiumFeaturesProfilesImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5907 */;
import react_native from "react-native" /* 6903 */;
import _modDef14041 from "module_14041" /* 14041 */;
import _modDef14042 from "module_14042" /* 14042 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14041 };
obj[1] = obj2;
obj[2] = { uri: _modDef14041 };
({ uri: _modDef14041 });
obj[3] = { uri: _modDef14042 };
let closure_5 = { width: 285, height: 177 };
({ uri: _modDef14042 });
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
