// Module ID: 14138
// Function ID: 14139
// Name: PremiumFeaturesProfilesImage
// Dependencies: [19, 21, 14139, 14140, 5958, 6957, 2]
// Exports: PremiumFeaturesProfilesImage

// Module 14138 (PremiumFeaturesProfilesImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6957 */;
import _modDef14139 from "module_14139" /* 14139 */;
import _modDef14140 from "module_14140" /* 14140 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14139 };
obj[1] = obj2;
obj[2] = { uri: _modDef14139 };
({ uri: _modDef14139 });
obj[3] = { uri: _modDef14140 };
let closure_5 = { width: 285, height: 177 };
({ uri: _modDef14140 });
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
