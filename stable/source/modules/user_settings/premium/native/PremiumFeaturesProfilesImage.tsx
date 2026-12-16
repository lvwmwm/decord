// Module ID: 14034
// Function ID: 14035
// Name: PremiumFeaturesProfilesImage
// Dependencies: [19, 21, 14035, 14036, 5906, 6902, 2]
// Exports: PremiumFeaturesProfilesImage

// Module 14034 (PremiumFeaturesProfilesImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5906 */;
import react_native from "react-native" /* 6902 */;
import _modDef14035 from "module_14035" /* 14035 */;
import _modDef14036 from "module_14036" /* 14036 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14035 };
obj[1] = obj2;
obj[2] = { uri: _modDef14035 };
({ uri: _modDef14035 });
obj[3] = { uri: _modDef14036 };
let closure_5 = { width: 285, height: 177 };
({ uri: _modDef14036 });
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
