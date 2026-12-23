// Module ID: 10279
// Function ID: 10280
// Name: NitroScheduleMessageSpotIllustration
// Dependencies: [19, 21, 10280, 10281, 10282, 7122, 6121, 2]

// Module 10279 (NitroScheduleMessageSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef10280 from "module_10280" /* 10280 */;
import _modDef10281 from "module_10281" /* 10281 */;
import _modDef10282 from "module_10282" /* 10282 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class NitroScheduleMessageSpotIllustration {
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
let obj2 = { uri: _modDef10280 };
obj[1] = obj2;
let obj3 = { uri: _modDef10281 };
obj[2] = obj3;
obj[3] = { uri: _modDef10282 };
NitroScheduleMessageSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef10282 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/NitroScheduleMessageSpotIllustration.native.tsx");

export { NitroScheduleMessageSpotIllustration };
