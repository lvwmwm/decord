// Module ID: 14140
// Function ID: 14141
// Name: PremiumFeaturesUploadsImage
// Dependencies: [19, 21, 14141, 14142, 5958, 6957, 2]
// Exports: PremiumFeaturesUploadsImage

// Module 14140 (PremiumFeaturesUploadsImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6957 */;
import _modDef14141 from "module_14141" /* 14141 */;
import _modDef14142 from "module_14142" /* 14142 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14141 };
obj[1] = obj2;
obj[2] = { uri: _modDef14141 };
({ uri: _modDef14141 });
obj[3] = { uri: _modDef14142 };
let closure_5 = { width: 250, height: 175 };
({ uri: _modDef14142 });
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
