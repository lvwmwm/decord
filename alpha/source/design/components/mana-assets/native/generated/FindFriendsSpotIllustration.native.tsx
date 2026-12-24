// Module ID: 14139
// Function ID: 14140
// Name: FindFriendsSpotIllustration
// Dependencies: [19, 21, 14140, 14141, 14142, 7122, 6121, 2]

// Module 14139 (FindFriendsSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef14140 from "module_14140" /* 14140 */;
import _modDef14141 from "module_14141" /* 14141 */;
import _modDef14142 from "module_14142" /* 14142 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class FindFriendsSpotIllustration {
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
let obj2 = { uri: _modDef14140 };
obj[1] = obj2;
let obj3 = { uri: _modDef14141 };
obj[2] = obj3;
obj[3] = { uri: _modDef14142 };
FindFriendsSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef14142 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/FindFriendsSpotIllustration.native.tsx");

export { FindFriendsSpotIllustration };
