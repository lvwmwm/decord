// Module ID: 10265
// Function ID: 10266
// Name: ScheduleMessageSpotIllustration
// Dependencies: [19, 21, 10266, 10267, 10268, 7122, 6121, 2]

// Module 10265 (ScheduleMessageSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef10266 from "module_10266" /* 10266 */;
import _modDef10267 from "module_10267" /* 10267 */;
import _modDef10268 from "module_10268" /* 10268 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class ScheduleMessageSpotIllustration {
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
let obj2 = { uri: _modDef10266 };
obj[1] = obj2;
let obj3 = { uri: _modDef10267 };
obj[2] = obj3;
obj[3] = { uri: _modDef10268 };
ScheduleMessageSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef10268 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ScheduleMessageSpotIllustration.native.tsx");

export { ScheduleMessageSpotIllustration };
