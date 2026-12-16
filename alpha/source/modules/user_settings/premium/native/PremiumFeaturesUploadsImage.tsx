// Module ID: 14223
// Function ID: 14224
// Name: PremiumFeaturesUploadsImage
// Dependencies: [19, 21, 14224, 14225, 6027, 7027, 2]
// Exports: PremiumFeaturesUploadsImage

// Module 14223 (PremiumFeaturesUploadsImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native from "react-native" /* 7027 */;
import _modDef14224 from "module_14224" /* 14224 */;
import _modDef14225 from "module_14225" /* 14225 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14224 };
obj[1] = obj2;
obj[2] = { uri: _modDef14224 };
({ uri: _modDef14224 });
obj[3] = { uri: _modDef14225 };
let closure_5 = { width: 250, height: 175 };
({ uri: _modDef14225 });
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
