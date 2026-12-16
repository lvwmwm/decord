// Module ID: 19506
// Function ID: 19507
// Name: BunnyIllocon
// Dependencies: [19, 21, 19507, 19508, 19509, 7027, 6027, 2]
// Exports: BunnyIllocon

// Module 19506 (BunnyIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native from "react-native" /* 7027 */;
import _modDef19507 from "module_19507" /* 19507 */;
import _modDef19508 from "module_19508" /* 19508 */;
import _modDef19509 from "module_19509" /* 19509 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19507 };
obj[1] = obj2;
obj[2] = { uri: _modDef19508 };
({ uri: _modDef19508 });
obj[3] = { uri: _modDef19509 };
({ uri: _modDef19509 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BunnyIllocon.native.tsx");

export function BunnyIllocon(size) {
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
  obj2 = num(7027);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
