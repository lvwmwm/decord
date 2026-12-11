// Module ID: 14101
// Function ID: 14102
// Name: PremiumFeaturesUploadsImage
// Dependencies: [19, 21, 14102, 14103, 5955, 6951, 2]
// Exports: PremiumFeaturesUploadsImage

// Module 14101 (PremiumFeaturesUploadsImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5955 */;
import react_native from "react-native" /* 6951 */;
import _modDef14102 from "module_14102" /* 14102 */;
import _modDef14103 from "module_14103" /* 14103 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14102 };
obj[1] = obj2;
obj[2] = { uri: _modDef14102 };
({ uri: _modDef14102 });
obj[3] = { uri: _modDef14103 };
let closure_5 = { width: 250, height: 175 };
({ uri: _modDef14103 });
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
