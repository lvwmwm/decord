// Module ID: 20730
// Function ID: 20731
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20731, 20732, 6027, 7027, 2]
// Exports: AssetChooserGradientImage

// Module 20730 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native from "react-native" /* 7027 */;
import _modDef20731 from "module_20731" /* 20731 */;
import _modDef20732 from "module_20732" /* 20732 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20731 };
obj[1] = obj2;
obj[2] = { uri: _modDef20731 };
({ uri: _modDef20731 });
obj[3] = { uri: _modDef20732 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20732 });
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
