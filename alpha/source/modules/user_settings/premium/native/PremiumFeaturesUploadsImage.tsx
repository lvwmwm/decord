// Module ID: 14118
// Function ID: 14119
// Name: PremiumFeaturesUploadsImage
// Dependencies: [19, 21, 14119, 14120, 5958, 6956, 2]
// Exports: PremiumFeaturesUploadsImage

// Module 14118 (PremiumFeaturesUploadsImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6956 */;
import _modDef14119 from "module_14119" /* 14119 */;
import _modDef14120 from "module_14120" /* 14120 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14119 };
obj[1] = obj2;
obj[2] = { uri: _modDef14119 };
({ uri: _modDef14119 });
obj[3] = { uri: _modDef14120 };
let closure_5 = { width: 250, height: 175 };
({ uri: _modDef14120 });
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
