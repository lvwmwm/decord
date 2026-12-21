// Module ID: 17309
// Function ID: 17310
// Name: WizardHatAndBookSpotIllustration
// Dependencies: [19, 21, 17310, 17311, 17312, 7024, 6023, 2]

// Module 17309 (WizardHatAndBookSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7024 */;
import _modDef17310 from "module_17310" /* 17310 */;
import _modDef17311 from "module_17311" /* 17311 */;
import _modDef17312 from "module_17312" /* 17312 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class WizardHatAndBookSpotIllustration {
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
let obj2 = { uri: _modDef17310 };
obj[1] = obj2;
let obj3 = { uri: _modDef17311 };
obj[2] = obj3;
obj[3] = { uri: _modDef17312 };
WizardHatAndBookSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef17312 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/WizardHatAndBookSpotIllustration.native.tsx");

export { WizardHatAndBookSpotIllustration };
