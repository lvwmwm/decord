// Module ID: 19549
// Function ID: 19550
// Name: ButterflyIllocon
// Dependencies: [19, 21, 19550, 19551, 19552, 7042, 6042, 2]
// Exports: ButterflyIllocon

// Module 19549 (ButterflyIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6042 */;
import react_native from "react-native" /* 7042 */;
import _modDef19550 from "module_19550" /* 19550 */;
import _modDef19551 from "module_19551" /* 19551 */;
import _modDef19552 from "module_19552" /* 19552 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19550 };
obj[1] = obj2;
obj[2] = { uri: _modDef19551 };
({ uri: _modDef19551 });
obj[3] = { uri: _modDef19552 };
({ uri: _modDef19552 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ButterflyIllocon.native.tsx");

export function ButterflyIllocon(size) {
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
  obj2 = num(7042);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
