// Module ID: 21313
// Function ID: 21314
// Name: PerksTicketSpotIllustration
// Dependencies: [19, 21, 21314, 21315, 21316, 7123, 6122, 2]

// Module 21313 (PerksTicketSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef21314 from "module_21314" /* 21314 */;
import _modDef21315 from "module_21315" /* 21315 */;
import _modDef21316 from "module_21316" /* 21316 */;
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
let obj2 = { uri: _modDef21314 };
obj[1] = obj2;
let obj3 = { uri: _modDef21315 };
obj[2] = obj3;
obj[3] = { uri: _modDef21316 };
PerksTicketSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef21316 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PerksTicketSpotIllustration.native.tsx");

export { PerksTicketSpotIllustration };
