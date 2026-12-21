// Module ID: 11941
// Function ID: 11942
// Name: ReminderWatchSpotIllustration
// Dependencies: [19, 21, 11942, 11943, 11944, 7024, 6023, 2]

// Module 11941 (ReminderWatchSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef11942 from "module_11942" /* 11942 */;
import _modDef11943 from "module_11943" /* 11943 */;
import _modDef11944 from "module_11944" /* 11944 */;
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
let obj2 = { uri: _modDef11942 };
obj[1] = obj2;
let obj3 = { uri: _modDef11943 };
obj[2] = obj3;
obj[3] = { uri: _modDef11944 };
ReminderWatchSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef11944 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ReminderWatchSpotIllustration.native.tsx");

export { ReminderWatchSpotIllustration };
