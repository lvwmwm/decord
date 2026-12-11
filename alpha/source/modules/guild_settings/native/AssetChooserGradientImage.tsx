// Module ID: 20536
// Function ID: 20537
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20537, 20538, 5958, 6956, 2]
// Exports: AssetChooserGradientImage

// Module 20536 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6956 */;
import _modDef20537 from "module_20537" /* 20537 */;
import _modDef20538 from "module_20538" /* 20538 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20537 };
obj[1] = obj2;
obj[2] = { uri: _modDef20537 };
({ uri: _modDef20537 });
obj[3] = { uri: _modDef20538 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20538 });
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
