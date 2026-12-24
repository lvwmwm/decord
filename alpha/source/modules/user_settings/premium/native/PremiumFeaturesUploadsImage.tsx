// Module ID: 14532
// Function ID: 14533
// Name: PremiumFeaturesUploadsImage
// Dependencies: [19, 21, 14533, 14534, 6121, 7122, 2]
// Exports: PremiumFeaturesUploadsImage

// Module 14532 (PremiumFeaturesUploadsImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef14533 from "module_14533" /* 14533 */;
import _modDef14534 from "module_14534" /* 14534 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14533 };
obj[1] = obj2;
obj[2] = { uri: _modDef14533 };
({ uri: _modDef14533 });
obj[3] = { uri: _modDef14534 };
let closure_5 = { width: 250, height: 175 };
({ uri: _modDef14534 });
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
