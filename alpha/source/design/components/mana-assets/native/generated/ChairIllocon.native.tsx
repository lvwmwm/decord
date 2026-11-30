// Module ID: 13743
// Function ID: 13744
// Name: ChairIllocon
// Dependencies: [19, 21, 13744, 13745, 13746, 7262, 5731, 2]
// Exports: ChairIllocon

// Module 13743 (ChairIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5731 */;
import react_native from "react-native" /* 7262 */;
import _modDef13744 from "module_13744" /* 13744 */;
import _modDef13745 from "module_13745" /* 13745 */;
import _modDef13746 from "module_13746" /* 13746 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13744 };
obj[1] = obj2;
obj[2] = { uri: _modDef13745 };
({ uri: _modDef13745 });
obj[3] = { uri: _modDef13746 };
({ uri: _modDef13746 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ChairIllocon.native.tsx");

export function ChairIllocon(size) {
  let accessibilityLabel;
  let accessible;
  let obj2;
  let resizeMode;
  let num = size.size;
  ({ accessible, accessibilityLabel, resizeMode } = size);
  if (num === undefined) {
    num = 64;
  }
  const items = [num];
  const memo = react.useMemo(() => {
    size = { width: num, height: num, intrinsicWidth: 64, intrinsicHeight: 64 };
    obj = react_native;
    return obj.getAssetSizeStyle(size);
  }, items);
  obj = { fadeDuration: 0, source: obj2.getAssetSource(obj), style: memo, accessible, accessibilityLabel, resizeMode };
  FastImageDefault;
  obj2 = num(7262);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
