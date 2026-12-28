// Module ID: 19361
// Function ID: 19362
// Name: MailboxSpotIllustration
// Dependencies: [19, 21, 19362, 19363, 19364, 7122, 6121, 2]

// Module 19361 (MailboxSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7122 */;
import _modDef19362 from "module_19362" /* 19362 */;
import _modDef19363 from "module_19363" /* 19363 */;
import _modDef19364 from "module_19364" /* 19364 */;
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
let obj2 = { uri: _modDef19362 };
obj[1] = obj2;
let obj3 = { uri: _modDef19363 };
obj[2] = obj3;
obj[3] = { uri: _modDef19364 };
MailboxSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef19364 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/MailboxSpotIllustration.native.tsx");

export { MailboxSpotIllustration };
