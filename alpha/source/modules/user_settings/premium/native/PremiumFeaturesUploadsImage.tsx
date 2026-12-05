// Module ID: 13922
// Function ID: 13923
// Name: PremiumFeaturesUploadsImage
// Dependencies: [19, 21, 13923, 13924, 5930, 6926, 2]
// Exports: PremiumFeaturesUploadsImage

// Module 13922 (PremiumFeaturesUploadsImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5930 */;
import react_native from "react-native" /* 6926 */;
import _modDef13923 from "module_13923" /* 13923 */;
import _modDef13924 from "module_13924" /* 13924 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13923 };
obj[1] = obj2;
obj[2] = { uri: _modDef13923 };
({ uri: _modDef13923 });
obj[3] = { uri: _modDef13924 };
let closure_5 = { width: 250, height: 175 };
({ uri: _modDef13924 });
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
