// Module ID: 20766
// Function ID: 20767
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20767, 20768, 6023, 7024, 2]
// Exports: AssetChooserGradientImage

// Module 20766 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef20767 from "module_20767" /* 20767 */;
import _modDef20768 from "module_20768" /* 20768 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20767 };
obj[1] = obj2;
obj[2] = { uri: _modDef20767 };
({ uri: _modDef20767 });
obj[3] = { uri: _modDef20768 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20768 });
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
