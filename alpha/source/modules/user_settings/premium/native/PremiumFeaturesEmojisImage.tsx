// Module ID: 13919
// Function ID: 13920
// Name: PremiumFeaturesEmojisImage
// Dependencies: [19, 21, 13920, 13921, 5930, 6926, 2]
// Exports: PremiumFeaturesEmojisImage

// Module 13919 (PremiumFeaturesEmojisImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5930 */;
import react_native from "react-native" /* 6926 */;
import _modDef13920 from "module_13920" /* 13920 */;
import _modDef13921 from "module_13921" /* 13921 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13920 };
obj[1] = obj2;
obj[2] = { uri: _modDef13920 };
({ uri: _modDef13920 });
obj[3] = { uri: _modDef13921 };
let closure_5 = { width: 314, height: 195 };
({ uri: _modDef13921 });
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
