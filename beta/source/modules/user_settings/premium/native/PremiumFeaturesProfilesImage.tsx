// Module ID: 14144
// Function ID: 14145
// Name: PremiumFeaturesProfilesImage
// Dependencies: [19, 21, 14145, 14146, 5958, 6957, 2]
// Exports: PremiumFeaturesProfilesImage

// Module 14144 (PremiumFeaturesProfilesImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6957 */;
import _modDef14145 from "module_14145" /* 14145 */;
import _modDef14146 from "module_14146" /* 14146 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14145 };
obj[1] = obj2;
obj[2] = { uri: _modDef14145 };
({ uri: _modDef14145 });
obj[3] = { uri: _modDef14146 };
let closure_5 = { width: 285, height: 177 };
({ uri: _modDef14146 });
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
