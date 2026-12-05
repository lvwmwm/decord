// Module ID: 13988
// Function ID: 13989
// Name: PremiumFeaturesProfilesImage
// Dependencies: [19, 21, 13989, 13990, 5903, 6899, 2]
// Exports: PremiumFeaturesProfilesImage

// Module 13988 (PremiumFeaturesProfilesImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5903 */;
import react_native from "react-native" /* 6899 */;
import _modDef13989 from "module_13989" /* 13989 */;
import _modDef13990 from "module_13990" /* 13990 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13989 };
obj[1] = obj2;
obj[2] = { uri: _modDef13989 };
({ uri: _modDef13989 });
obj[3] = { uri: _modDef13990 };
let closure_5 = { width: 285, height: 177 };
({ uri: _modDef13990 });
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
