// Module ID: 12061
// Function ID: 12062
// Name: ReminderWatchSpotIllustration
// Dependencies: [19, 21, 12062, 12063, 12064, 7122, 6121, 2]

// Module 12061 (ReminderWatchSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef12062 from "module_12062" /* 12062 */;
import _modDef12063 from "module_12063" /* 12063 */;
import _modDef12064 from "module_12064" /* 12064 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class ReminderWatchSpotIllustration {
  constructor(width) {
    let accessibilityLabel;
    let accessible;
    let obj2;
    let obj3;
    let resizeMode;
    width = width.width;
    const height = width.height;
    let num = width.scale;
    ({ accessible, accessibilityLabel, resizeMode } = width);
    if (num === undefined) {
      num = 1;
    }
    const items = [width, height, num];
    const memo = react.useMemo(() => {
      size = { width, height, scale: num, intrinsicWidth: 288, intrinsicHeight: 192 };
      obj = react_native;
      return obj.getAssetSizeStyle(size);
    }, items);
    obj = { fadeDuration: 0, source: obj2.getAssetSource(obj), style: memo, accessible, accessibilityLabel, resizeMode: obj3.getAssetResizeMode(resizeMode) };
    height(num[6]);
    obj2 = width(num[5]);
    obj3 = width(num[5]);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={obj3.getAssetResizeMode(resizeMode)} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12062 };
obj[1] = obj2;
let obj3 = { uri: _modDef12063 };
obj[2] = obj3;
obj[3] = { uri: _modDef12064 };
ReminderWatchSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef12064 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ReminderWatchSpotIllustration.native.tsx");

export { ReminderWatchSpotIllustration };
