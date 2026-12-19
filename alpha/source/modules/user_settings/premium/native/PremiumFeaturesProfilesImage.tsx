// Module ID: 14361
// Function ID: 14362
// Name: PremiumFeaturesProfilesImage
// Dependencies: [19, 21, 14362, 14363, 6023, 7024, 2]
// Exports: PremiumFeaturesProfilesImage

// Module 14361 (PremiumFeaturesProfilesImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef14362 from "module_14362" /* 14362 */;
import _modDef14363 from "module_14363" /* 14363 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14362 };
obj[1] = obj2;
obj[2] = { uri: _modDef14362 };
({ uri: _modDef14362 });
obj[3] = { uri: _modDef14363 };
let closure_5 = { width: 285, height: 177 };
({ uri: _modDef14363 });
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
