// Module ID: 14358
// Function ID: 14359
// Name: PremiumFeaturesUploadsImage
// Dependencies: [19, 21, 14359, 14360, 6023, 7024, 2]
// Exports: PremiumFeaturesUploadsImage

// Module 14358 (PremiumFeaturesUploadsImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef14359 from "module_14359" /* 14359 */;
import _modDef14360 from "module_14360" /* 14360 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14359 };
obj[1] = obj2;
obj[2] = { uri: _modDef14359 };
({ uri: _modDef14359 });
obj[3] = { uri: _modDef14360 };
let closure_5 = { width: 250, height: 175 };
({ uri: _modDef14360 });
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
