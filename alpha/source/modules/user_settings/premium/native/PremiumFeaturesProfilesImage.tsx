// Module ID: 14104
// Function ID: 14105
// Name: PremiumFeaturesProfilesImage
// Dependencies: [19, 21, 14105, 14106, 5955, 6951, 2]
// Exports: PremiumFeaturesProfilesImage

// Module 14104 (PremiumFeaturesProfilesImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5955 */;
import react_native from "react-native" /* 6951 */;
import _modDef14105 from "module_14105" /* 14105 */;
import _modDef14106 from "module_14106" /* 14106 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14105 };
obj[1] = obj2;
obj[2] = { uri: _modDef14105 };
({ uri: _modDef14105 });
obj[3] = { uri: _modDef14106 };
let closure_5 = { width: 285, height: 177 };
({ uri: _modDef14106 });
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
