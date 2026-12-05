// Module ID: 13925
// Function ID: 13926
// Name: PremiumFeaturesProfilesImage
// Dependencies: [19, 21, 13926, 13927, 5930, 6926, 2]
// Exports: PremiumFeaturesProfilesImage

// Module 13925 (PremiumFeaturesProfilesImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5930 */;
import react_native from "react-native" /* 6926 */;
import _modDef13926 from "module_13926" /* 13926 */;
import _modDef13927 from "module_13927" /* 13927 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13926 };
obj[1] = obj2;
obj[2] = { uri: _modDef13926 };
({ uri: _modDef13926 });
obj[3] = { uri: _modDef13927 };
let closure_5 = { width: 285, height: 177 };
({ uri: _modDef13927 });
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
