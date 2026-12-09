// Module ID: 20374
// Function ID: 20375
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20375, 20376, 5904, 6900, 2]
// Exports: AssetChooserGradientImage

// Module 20374 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5904 */;
import react_native from "react-native" /* 6900 */;
import _modDef20375 from "module_20375" /* 20375 */;
import _modDef20376 from "module_20376" /* 20376 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20375 };
obj[1] = obj2;
obj[2] = { uri: _modDef20375 };
({ uri: _modDef20375 });
obj[3] = { uri: _modDef20376 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20376 });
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
