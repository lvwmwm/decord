// Module ID: 18840
// Function ID: 18841
// Name: BeeIllocon
// Dependencies: [19, 21, 18841, 18842, 18843, 7319, 5788, 2]
// Exports: BeeIllocon

// Module 18840 (BeeIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5788 */;
import react_native from "react-native" /* 7319 */;
import _modDef18841 from "module_18841" /* 18841 */;
import _modDef18842 from "module_18842" /* 18842 */;
import _modDef18843 from "module_18843" /* 18843 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef18841 };
obj[1] = obj2;
obj[2] = { uri: _modDef18842 };
({ uri: _modDef18842 });
obj[3] = { uri: _modDef18843 };
({ uri: _modDef18843 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BeeIllocon.native.tsx");

export function BeeIllocon(size) {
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
  obj2 = num(7319);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
