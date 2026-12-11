// Module ID: 14121
// Function ID: 14122
// Name: PremiumFeaturesProfilesImage
// Dependencies: [19, 21, 14122, 14123, 5958, 6956, 2]
// Exports: PremiumFeaturesProfilesImage

// Module 14121 (PremiumFeaturesProfilesImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6956 */;
import _modDef14122 from "module_14122" /* 14122 */;
import _modDef14123 from "module_14123" /* 14123 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14122 };
obj[1] = obj2;
obj[2] = { uri: _modDef14122 };
({ uri: _modDef14122 });
obj[3] = { uri: _modDef14123 };
let closure_5 = { width: 285, height: 177 };
({ uri: _modDef14123 });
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
