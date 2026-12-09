// Module ID: 13701
// Function ID: 13702
// Name: ChairIllocon
// Dependencies: [19, 21, 13702, 13703, 13704, 6917, 5921, 2]
// Exports: ChairIllocon

// Module 13701 (ChairIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5921 */;
import react_native from "react-native" /* 6917 */;
import _modDef13702 from "module_13702" /* 13702 */;
import _modDef13703 from "module_13703" /* 13703 */;
import _modDef13704 from "module_13704" /* 13704 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13702 };
obj[1] = obj2;
obj[2] = { uri: _modDef13703 };
({ uri: _modDef13703 });
obj[3] = { uri: _modDef13704 };
({ uri: _modDef13704 });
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
  obj2 = num(6917);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
