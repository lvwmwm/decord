// Module ID: 20385
// Function ID: 20386
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20386, 20387, 5904, 6900, 2]
// Exports: AssetChooserGradientImage

// Module 20385 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5904 */;
import react_native from "react-native" /* 6900 */;
import _modDef20386 from "module_20386" /* 20386 */;
import _modDef20387 from "module_20387" /* 20387 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20386 };
obj[1] = obj2;
obj[2] = { uri: _modDef20386 };
({ uri: _modDef20386 });
obj[3] = { uri: _modDef20387 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20387 });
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
