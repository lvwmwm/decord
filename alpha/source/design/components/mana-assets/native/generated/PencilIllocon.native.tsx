// Module ID: 13673
// Function ID: 13674
// Name: PencilIllocon
// Dependencies: [19, 21, 13674, 13543, 13675, 6917, 5921, 2]
// Exports: PencilIllocon

// Module 13673 (PencilIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5921 */;
import react_native from "react-native" /* 6917 */;
import _modDef13543 from "module_13543" /* 13543 */;
import _modDef13674 from "module_13674" /* 13674 */;
import _modDef13675 from "module_13675" /* 13675 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13674 };
obj[1] = obj2;
obj[2] = { uri: _modDef13543 };
({ uri: _modDef13543 });
obj[3] = { uri: _modDef13675 };
({ uri: _modDef13675 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PencilIllocon.native.tsx");

export function PencilIllocon(size) {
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
