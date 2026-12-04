// Module ID: 13921
// Function ID: 13922
// Name: PremiumFeaturesUploadsImage
// Dependencies: [19, 21, 13922, 13923, 5930, 6924, 2]
// Exports: PremiumFeaturesUploadsImage

// Module 13921 (PremiumFeaturesUploadsImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5930 */;
import react_native from "react-native" /* 6924 */;
import _modDef13922 from "module_13922" /* 13922 */;
import _modDef13923 from "module_13923" /* 13923 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13922 };
obj[1] = obj2;
obj[2] = { uri: _modDef13922 };
({ uri: _modDef13922 });
obj[3] = { uri: _modDef13923 };
let closure_5 = { width: 250, height: 175 };
({ uri: _modDef13923 });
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
