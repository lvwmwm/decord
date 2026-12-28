// Module ID: 20918
// Function ID: 20919
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20919, 20920, 6121, 7122, 2]
// Exports: AssetChooserGradientImage

// Module 20918 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef20919 from "module_20919" /* 20919 */;
import _modDef20920 from "module_20920" /* 20920 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20919 };
obj[1] = obj2;
obj[2] = { uri: _modDef20919 };
({ uri: _modDef20919 });
obj[3] = { uri: _modDef20920 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20920 });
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
