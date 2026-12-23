// Module ID: 17424
// Function ID: 17425
// Name: WizardHatAndBookSpotIllustration
// Dependencies: [19, 21, 17425, 17426, 17427, 7120, 6119, 2]

// Module 17424 (WizardHatAndBookSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7120 */;
import _modDef17425 from "module_17425" /* 17425 */;
import _modDef17426 from "module_17426" /* 17426 */;
import _modDef17427 from "module_17427" /* 17427 */;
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
let obj2 = { uri: _modDef17425 };
obj[1] = obj2;
let obj3 = { uri: _modDef17426 };
obj[2] = obj3;
obj[3] = { uri: _modDef17427 };
WizardHatAndBookSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef17427 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/WizardHatAndBookSpotIllustration.native.tsx");

export { WizardHatAndBookSpotIllustration };
