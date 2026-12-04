// Module ID: 13918
// Function ID: 13919
// Name: PremiumFeaturesEmojisImage
// Dependencies: [19, 21, 13919, 13920, 5930, 6924, 2]
// Exports: PremiumFeaturesEmojisImage

// Module 13918 (PremiumFeaturesEmojisImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5930 */;
import react_native from "react-native" /* 6924 */;
import _modDef13919 from "module_13919" /* 13919 */;
import _modDef13920 from "module_13920" /* 13920 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13919 };
obj[1] = obj2;
obj[2] = { uri: _modDef13919 };
({ uri: _modDef13919 });
obj[3] = { uri: _modDef13920 };
let closure_5 = { width: 314, height: 195 };
({ uri: _modDef13920 });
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
