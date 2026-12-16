// Module ID: 14221
// Function ID: 14222
// Name: PremiumFeaturesUploadsImage
// Dependencies: [19, 21, 14222, 14223, 6027, 7027, 2]
// Exports: PremiumFeaturesUploadsImage

// Module 14221 (PremiumFeaturesUploadsImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native from "react-native" /* 7027 */;
import _modDef14222 from "module_14222" /* 14222 */;
import _modDef14223 from "module_14223" /* 14223 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14222 };
obj[1] = obj2;
obj[2] = { uri: _modDef14222 };
({ uri: _modDef14222 });
obj[3] = { uri: _modDef14223 };
let closure_5 = { width: 250, height: 175 };
({ uri: _modDef14223 });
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
