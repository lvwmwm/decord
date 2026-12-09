// Module ID: 14064
// Function ID: 14065
// Name: PremiumFeaturesProfilesImage
// Dependencies: [19, 21, 14065, 14066, 5921, 6917, 2]
// Exports: PremiumFeaturesProfilesImage

// Module 14064 (PremiumFeaturesProfilesImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5921 */;
import react_native from "react-native" /* 6917 */;
import _modDef14065 from "module_14065" /* 14065 */;
import _modDef14066 from "module_14066" /* 14066 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14065 };
obj[1] = obj2;
obj[2] = { uri: _modDef14065 };
({ uri: _modDef14065 });
obj[3] = { uri: _modDef14066 };
let closure_5 = { width: 285, height: 177 };
({ uri: _modDef14066 });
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
