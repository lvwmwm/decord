// Module ID: 20492
// Function ID: 20493
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20493, 20494, 5866, 6859, 2]
// Exports: AssetChooserGradientImage

// Module 20492 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5866 */;
import react_native from "react-native" /* 6859 */;
import _modDef20493 from "module_20493" /* 20493 */;
import _modDef20494 from "module_20494" /* 20494 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20493 };
obj[1] = obj2;
obj[2] = { uri: _modDef20493 };
({ uri: _modDef20493 });
obj[3] = { uri: _modDef20494 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20494 });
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
