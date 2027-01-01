// Module ID: 17591
// Function ID: 17592
// Name: WizardHatAndBookSpotIllustration
// Dependencies: [19, 21, 17592, 17593, 17594, 7123, 6122, 2]

// Module 17591 (WizardHatAndBookSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef17592 from "module_17592" /* 17592 */;
import _modDef17593 from "module_17593" /* 17593 */;
import _modDef17594 from "module_17594" /* 17594 */;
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
let obj2 = { uri: _modDef17592 };
obj[1] = obj2;
let obj3 = { uri: _modDef17593 };
obj[2] = obj3;
obj[3] = { uri: _modDef17594 };
WizardHatAndBookSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef17594 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/WizardHatAndBookSpotIllustration.native.tsx");

export { WizardHatAndBookSpotIllustration };
