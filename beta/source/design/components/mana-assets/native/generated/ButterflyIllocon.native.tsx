// Module ID: 19196
// Function ID: 19197
// Name: ButterflyIllocon
// Dependencies: [19, 21, 19197, 19198, 19199, 6902, 5906, 2]
// Exports: ButterflyIllocon

// Module 19196 (ButterflyIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5906 */;
import react_native from "react-native" /* 6902 */;
import _modDef19197 from "module_19197" /* 19197 */;
import _modDef19198 from "module_19198" /* 19198 */;
import _modDef19199 from "module_19199" /* 19199 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19197 };
obj[1] = obj2;
obj[2] = { uri: _modDef19198 };
({ uri: _modDef19198 });
obj[3] = { uri: _modDef19199 };
({ uri: _modDef19199 });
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
  obj2 = num(6902);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
