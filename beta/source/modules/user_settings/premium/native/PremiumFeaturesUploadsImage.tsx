// Module ID: 14521
// Function ID: 14522
// Name: PremiumFeaturesUploadsImage
// Dependencies: [19, 21, 14522, 14523, 6119, 7120, 2]
// Exports: PremiumFeaturesUploadsImage

// Module 14521 (PremiumFeaturesUploadsImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6119 */;
import react_native from "react-native" /* 7120 */;
import _modDef14522 from "module_14522" /* 14522 */;
import _modDef14523 from "module_14523" /* 14523 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14522 };
obj[1] = obj2;
obj[2] = { uri: _modDef14522 };
({ uri: _modDef14522 });
obj[3] = { uri: _modDef14523 };
let closure_5 = { width: 250, height: 175 };
({ uri: _modDef14523 });
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesUploadsImage.tsx");

export function PremiumFeaturesUploadsImage(arg0) {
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
