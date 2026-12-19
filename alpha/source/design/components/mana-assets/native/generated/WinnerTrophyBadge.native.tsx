// Module ID: 10754
// Function ID: 10755
// Name: WinnerTrophyBadge
// Dependencies: [19, 21, 10755, 10756, 10757, 7024, 6023, 2]

// Module 10754 (WinnerTrophyBadge)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef10755 from "module_10755" /* 10755 */;
import _modDef10756 from "module_10756" /* 10756 */;
import _modDef10757 from "module_10757" /* 10757 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class WinnerTrophyBadge {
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
      size = { width, height, scale: num, intrinsicWidth: 24, intrinsicHeight: 24 };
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
let obj2 = { uri: _modDef10755 };
obj[1] = obj2;
let obj3 = { uri: _modDef10756 };
obj[2] = obj3;
obj[3] = { uri: _modDef10757 };
WinnerTrophyBadge.asset = { kind: "illustration", width: 24, height: 24 };
({ uri: _modDef10757 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/WinnerTrophyBadge.native.tsx");

export { WinnerTrophyBadge };
