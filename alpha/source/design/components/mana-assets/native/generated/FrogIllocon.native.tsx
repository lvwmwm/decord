// Module ID: 19618
// Function ID: 19619
// Name: FrogIllocon
// Dependencies: [19, 21, 19619, 19620, 19621, 7052, 6051, 2]
// Exports: FrogIllocon

// Module 19618 (FrogIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6051 */;
import react_native from "react-native" /* 7052 */;
import _modDef19619 from "module_19619" /* 19619 */;
import _modDef19620 from "module_19620" /* 19620 */;
import _modDef19621 from "module_19621" /* 19621 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19619 };
obj[1] = obj2;
obj[2] = { uri: _modDef19620 };
({ uri: _modDef19620 });
obj[3] = { uri: _modDef19621 };
({ uri: _modDef19621 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/FrogIllocon.native.tsx");

export function FrogIllocon(size) {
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
  obj2 = num(7052);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
