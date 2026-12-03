// Module ID: 13856
// Function ID: 13857
// Name: PremiumFeaturesUploadsImage
// Dependencies: [19, 21, 13857, 13858, 5866, 6859, 2]
// Exports: PremiumFeaturesUploadsImage

// Module 13856 (PremiumFeaturesUploadsImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5866 */;
import react_native from "react-native" /* 6859 */;
import _modDef13857 from "module_13857" /* 13857 */;
import _modDef13858 from "module_13858" /* 13858 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13857 };
obj[1] = obj2;
obj[2] = { uri: _modDef13857 };
({ uri: _modDef13857 });
obj[3] = { uri: _modDef13858 };
let closure_5 = { width: 250, height: 175 };
({ uri: _modDef13858 });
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
