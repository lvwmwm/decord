// Module ID: 20383
// Function ID: 20384
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20384, 20385, 5906, 6902, 2]
// Exports: AssetChooserGradientImage

// Module 20383 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5906 */;
import react_native from "react-native" /* 6902 */;
import _modDef20384 from "module_20384" /* 20384 */;
import _modDef20385 from "module_20385" /* 20385 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20384 };
obj[1] = obj2;
obj[2] = { uri: _modDef20384 };
({ uri: _modDef20384 });
obj[3] = { uri: _modDef20385 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20385 });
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
