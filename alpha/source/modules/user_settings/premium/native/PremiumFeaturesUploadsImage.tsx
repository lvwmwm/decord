// Module ID: 14618
// Function ID: 14619
// Name: PremiumFeaturesUploadsImage
// Dependencies: [19, 21, 14619, 14620, 6122, 7123, 2]
// Exports: PremiumFeaturesUploadsImage

// Module 14618 (PremiumFeaturesUploadsImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef14619 from "module_14619" /* 14619 */;
import _modDef14620 from "module_14620" /* 14620 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14619 };
obj[1] = obj2;
obj[2] = { uri: _modDef14619 };
({ uri: _modDef14619 });
obj[3] = { uri: _modDef14620 };
let closure_5 = { width: 250, height: 175 };
({ uri: _modDef14620 });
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
