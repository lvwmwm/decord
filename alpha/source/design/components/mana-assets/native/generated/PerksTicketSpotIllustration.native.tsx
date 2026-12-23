// Module ID: 21230
// Function ID: 21231
// Name: PerksTicketSpotIllustration
// Dependencies: [19, 21, 21231, 21232, 21233, 7122, 6121, 2]

// Module 21230 (PerksTicketSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef21231 from "module_21231" /* 21231 */;
import _modDef21232 from "module_21232" /* 21232 */;
import _modDef21233 from "module_21233" /* 21233 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class PerksTicketSpotIllustration {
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
let obj2 = { uri: _modDef21231 };
obj[1] = obj2;
let obj3 = { uri: _modDef21232 };
obj[2] = obj3;
obj[3] = { uri: _modDef21233 };
PerksTicketSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef21233 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PerksTicketSpotIllustration.native.tsx");

export { PerksTicketSpotIllustration };
