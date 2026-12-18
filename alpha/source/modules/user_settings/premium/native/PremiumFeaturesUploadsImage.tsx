// Module ID: 14289
// Function ID: 14290
// Name: PremiumFeaturesUploadsImage
// Dependencies: [19, 21, 14290, 14291, 6051, 7052, 2]
// Exports: PremiumFeaturesUploadsImage

// Module 14289 (PremiumFeaturesUploadsImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6051 */;
import react_native from "react-native" /* 7052 */;
import _modDef14290 from "module_14290" /* 14290 */;
import _modDef14291 from "module_14291" /* 14291 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14290 };
obj[1] = obj2;
obj[2] = { uri: _modDef14290 };
({ uri: _modDef14290 });
obj[3] = { uri: _modDef14291 };
let closure_5 = { width: 250, height: 175 };
({ uri: _modDef14291 });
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
