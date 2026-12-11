// Module ID: 21002
// Function ID: 21003
// Name: PlaneIllocon
// Dependencies: [19, 21, 21003, 13471, 21004, 6951, 5955, 2]
// Exports: PlaneIllocon

// Module 21002 (PlaneIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5955 */;
import react_native from "react-native" /* 6951 */;
import _modDef13471 from "module_13471" /* 13471 */;
import _modDef21003 from "module_21003" /* 21003 */;
import _modDef21004 from "module_21004" /* 21004 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef21003 };
obj[1] = obj2;
obj[2] = { uri: _modDef13471 };
({ uri: _modDef13471 });
obj[3] = { uri: _modDef21004 };
({ uri: _modDef21004 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PlaneIllocon.native.tsx");

export function PlaneIllocon(size) {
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
  obj2 = num(6951);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
