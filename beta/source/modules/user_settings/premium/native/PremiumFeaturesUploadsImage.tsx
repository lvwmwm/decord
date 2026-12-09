// Module ID: 14031
// Function ID: 14032
// Name: PremiumFeaturesUploadsImage
// Dependencies: [19, 21, 14032, 14033, 5906, 6902, 2]
// Exports: PremiumFeaturesUploadsImage

// Module 14031 (PremiumFeaturesUploadsImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5906 */;
import react_native from "react-native" /* 6902 */;
import _modDef14032 from "module_14032" /* 14032 */;
import _modDef14033 from "module_14033" /* 14033 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14032 };
obj[1] = obj2;
obj[2] = { uri: _modDef14032 };
({ uri: _modDef14032 });
obj[3] = { uri: _modDef14033 };
let closure_5 = { width: 250, height: 175 };
({ uri: _modDef14033 });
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
