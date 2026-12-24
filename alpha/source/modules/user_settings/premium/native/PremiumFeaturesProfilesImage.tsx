// Module ID: 14535
// Function ID: 14536
// Name: PremiumFeaturesProfilesImage
// Dependencies: [19, 21, 14536, 14537, 6121, 7122, 2]
// Exports: PremiumFeaturesProfilesImage

// Module 14535 (PremiumFeaturesProfilesImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef14536 from "module_14536" /* 14536 */;
import _modDef14537 from "module_14537" /* 14537 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14536 };
obj[1] = obj2;
obj[2] = { uri: _modDef14536 };
({ uri: _modDef14536 });
obj[3] = { uri: _modDef14537 };
let closure_5 = { width: 285, height: 177 };
({ uri: _modDef14537 });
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
