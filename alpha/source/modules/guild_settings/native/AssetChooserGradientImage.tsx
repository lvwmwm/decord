// Module ID: 20764
// Function ID: 20765
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20765, 20766, 6042, 7042, 2]
// Exports: AssetChooserGradientImage

// Module 20764 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6042 */;
import react_native from "react-native" /* 7042 */;
import _modDef20765 from "module_20765" /* 20765 */;
import _modDef20766 from "module_20766" /* 20766 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20765 };
obj[1] = obj2;
obj[2] = { uri: _modDef20765 };
({ uri: _modDef20765 });
obj[3] = { uri: _modDef20766 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20766 });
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
