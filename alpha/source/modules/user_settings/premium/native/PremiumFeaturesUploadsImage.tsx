// Module ID: 13985
// Function ID: 13986
// Name: PremiumFeaturesUploadsImage
// Dependencies: [19, 21, 13986, 13987, 5903, 6899, 2]
// Exports: PremiumFeaturesUploadsImage

// Module 13985 (PremiumFeaturesUploadsImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5903 */;
import react_native from "react-native" /* 6899 */;
import _modDef13986 from "module_13986" /* 13986 */;
import _modDef13987 from "module_13987" /* 13987 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13986 };
obj[1] = obj2;
obj[2] = { uri: _modDef13986 };
({ uri: _modDef13986 });
obj[3] = { uri: _modDef13987 };
let closure_5 = { width: 250, height: 175 };
({ uri: _modDef13987 });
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
