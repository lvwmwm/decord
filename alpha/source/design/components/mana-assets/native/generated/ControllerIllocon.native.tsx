// Module ID: 13472
// Function ID: 13473
// Name: ControllerIllocon
// Dependencies: [19, 21, 13473, 13474, 13475, 6859, 5866, 2]
// Exports: ControllerIllocon

// Module 13472 (ControllerIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5866 */;
import react_native from "react-native" /* 6859 */;
import _modDef13473 from "module_13473" /* 13473 */;
import _modDef13474 from "module_13474" /* 13474 */;
import _modDef13475 from "module_13475" /* 13475 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13473 };
obj[1] = obj2;
obj[2] = { uri: _modDef13474 };
({ uri: _modDef13474 });
obj[3] = { uri: _modDef13475 };
({ uri: _modDef13475 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ControllerIllocon.native.tsx");

export function ControllerIllocon(size) {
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
  obj2 = num(6859);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
