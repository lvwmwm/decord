// Module ID: 19404
// Function ID: 19405
// Name: BeeIllocon
// Dependencies: [19, 21, 19405, 19406, 19407, 6957, 5958, 2]
// Exports: BeeIllocon

// Module 19404 (BeeIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6957 */;
import _modDef19405 from "module_19405" /* 19405 */;
import _modDef19406 from "module_19406" /* 19406 */;
import _modDef19407 from "module_19407" /* 19407 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19405 };
obj[1] = obj2;
obj[2] = { uri: _modDef19406 };
({ uri: _modDef19406 });
obj[3] = { uri: _modDef19407 };
({ uri: _modDef19407 });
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
  obj2 = num(6957);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
