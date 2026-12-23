// Module ID: 14526
// Function ID: 14527
// Name: PremiumFeaturesProfilesImage
// Dependencies: [19, 21, 14527, 14528, 6121, 7122, 2]
// Exports: PremiumFeaturesProfilesImage

// Module 14526 (PremiumFeaturesProfilesImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef14527 from "module_14527" /* 14527 */;
import _modDef14528 from "module_14528" /* 14528 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14527 };
obj[1] = obj2;
obj[2] = { uri: _modDef14527 };
({ uri: _modDef14527 });
obj[3] = { uri: _modDef14528 };
let closure_5 = { width: 285, height: 177 };
({ uri: _modDef14528 });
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
