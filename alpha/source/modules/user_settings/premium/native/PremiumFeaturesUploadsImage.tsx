// Module ID: 14061
// Function ID: 14062
// Name: PremiumFeaturesUploadsImage
// Dependencies: [19, 21, 14062, 14063, 5921, 6917, 2]
// Exports: PremiumFeaturesUploadsImage

// Module 14061 (PremiumFeaturesUploadsImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5921 */;
import react_native from "react-native" /* 6917 */;
import _modDef14062 from "module_14062" /* 14062 */;
import _modDef14063 from "module_14063" /* 14063 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14062 };
obj[1] = obj2;
obj[2] = { uri: _modDef14062 };
({ uri: _modDef14062 });
obj[3] = { uri: _modDef14063 };
let closure_5 = { width: 250, height: 175 };
({ uri: _modDef14063 });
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
