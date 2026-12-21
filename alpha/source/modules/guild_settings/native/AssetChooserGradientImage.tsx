// Module ID: 20774
// Function ID: 20775
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20775, 20776, 6023, 7024, 2]
// Exports: AssetChooserGradientImage

// Module 20774 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef20775 from "module_20775" /* 20775 */;
import _modDef20776 from "module_20776" /* 20776 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20775 };
obj[1] = obj2;
obj[2] = { uri: _modDef20775 };
({ uri: _modDef20775 });
obj[3] = { uri: _modDef20776 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20776 });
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
