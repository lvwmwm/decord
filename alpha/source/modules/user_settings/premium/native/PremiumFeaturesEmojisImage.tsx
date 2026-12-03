// Module ID: 13853
// Function ID: 13854
// Name: PremiumFeaturesEmojisImage
// Dependencies: [19, 21, 13854, 13855, 5866, 6859, 2]
// Exports: PremiumFeaturesEmojisImage

// Module 13853 (PremiumFeaturesEmojisImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5866 */;
import react_native from "react-native" /* 6859 */;
import _modDef13854 from "module_13854" /* 13854 */;
import _modDef13855 from "module_13855" /* 13855 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13854 };
obj[1] = obj2;
obj[2] = { uri: _modDef13854 };
({ uri: _modDef13854 });
obj[3] = { uri: _modDef13855 };
let closure_5 = { width: 314, height: 195 };
({ uri: _modDef13855 });
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesEmojisImage.tsx");

export function PremiumFeaturesEmojisImage(arg0) {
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
