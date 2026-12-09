// Module ID: 20457
// Function ID: 20458
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20458, 20459, 5921, 6917, 2]
// Exports: AssetChooserGradientImage

// Module 20457 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5921 */;
import react_native from "react-native" /* 6917 */;
import _modDef20458 from "module_20458" /* 20458 */;
import _modDef20459 from "module_20459" /* 20459 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20458 };
obj[1] = obj2;
obj[2] = { uri: _modDef20458 };
({ uri: _modDef20458 });
obj[3] = { uri: _modDef20459 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20459 });
const result = size.fileFinishedImporting("modules/guild_settings/native/AssetChooserGradientImage.tsx");

export function AssetChooserGradientImage(arg0) {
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
