// Module ID: 14029
// Function ID: 14030
// Name: PremiumFeaturesUploadsImage
// Dependencies: [19, 21, 14030, 14031, 5904, 6900, 2]
// Exports: PremiumFeaturesUploadsImage

// Module 14029 (PremiumFeaturesUploadsImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5904 */;
import react_native from "react-native" /* 6900 */;
import _modDef14030 from "module_14030" /* 14030 */;
import _modDef14031 from "module_14031" /* 14031 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14030 };
obj[1] = obj2;
obj[2] = { uri: _modDef14030 };
({ uri: _modDef14030 });
obj[3] = { uri: _modDef14031 };
let closure_5 = { width: 250, height: 175 };
({ uri: _modDef14031 });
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
