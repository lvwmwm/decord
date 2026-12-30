// Module ID: 19439
// Function ID: 19440
// Name: MailboxSpotIllustration
// Dependencies: [19, 21, 19440, 19441, 19442, 7123, 6122, 2]

// Module 19439 (MailboxSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef19440 from "module_19440" /* 19440 */;
import _modDef19441 from "module_19441" /* 19441 */;
import _modDef19442 from "module_19442" /* 19442 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class MailboxSpotIllustration {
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
let obj2 = { uri: _modDef19440 };
obj[1] = obj2;
let obj3 = { uri: _modDef19441 };
obj[2] = obj3;
obj[3] = { uri: _modDef19442 };
MailboxSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef19442 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/MailboxSpotIllustration.native.tsx");

export { MailboxSpotIllustration };
