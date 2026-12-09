// Module ID: 14032
// Function ID: 14033
// Name: PremiumFeaturesProfilesImage
// Dependencies: [19, 21, 14033, 14034, 5904, 6900, 2]
// Exports: PremiumFeaturesProfilesImage

// Module 14032 (PremiumFeaturesProfilesImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5904 */;
import react_native from "react-native" /* 6900 */;
import _modDef14033 from "module_14033" /* 14033 */;
import _modDef14034 from "module_14034" /* 14034 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14033 };
obj[1] = obj2;
obj[2] = { uri: _modDef14033 };
({ uri: _modDef14033 });
obj[3] = { uri: _modDef14034 };
let closure_5 = { width: 285, height: 177 };
({ uri: _modDef14034 });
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
