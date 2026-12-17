// Module ID: 14258
// Function ID: 14259
// Name: PremiumFeaturesUploadsImage
// Dependencies: [19, 21, 14259, 14260, 6042, 7042, 2]
// Exports: PremiumFeaturesUploadsImage

// Module 14258 (PremiumFeaturesUploadsImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6042 */;
import react_native from "react-native" /* 7042 */;
import _modDef14259 from "module_14259" /* 14259 */;
import _modDef14260 from "module_14260" /* 14260 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14259 };
obj[1] = obj2;
obj[2] = { uri: _modDef14259 };
({ uri: _modDef14259 });
obj[3] = { uri: _modDef14260 };
let closure_5 = { width: 250, height: 175 };
({ uri: _modDef14260 });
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
