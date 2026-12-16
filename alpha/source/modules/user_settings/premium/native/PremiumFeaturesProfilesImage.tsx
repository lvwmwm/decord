// Module ID: 14226
// Function ID: 14227
// Name: PremiumFeaturesProfilesImage
// Dependencies: [19, 21, 14227, 14228, 6027, 7027, 2]
// Exports: PremiumFeaturesProfilesImage

// Module 14226 (PremiumFeaturesProfilesImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native from "react-native" /* 7027 */;
import _modDef14227 from "module_14227" /* 14227 */;
import _modDef14228 from "module_14228" /* 14228 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14227 };
obj[1] = obj2;
obj[2] = { uri: _modDef14227 };
({ uri: _modDef14227 });
obj[3] = { uri: _modDef14228 };
let closure_5 = { width: 285, height: 177 };
({ uri: _modDef14228 });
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
