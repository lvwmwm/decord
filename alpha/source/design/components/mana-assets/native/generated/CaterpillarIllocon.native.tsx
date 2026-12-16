// Module ID: 19509
// Function ID: 19510
// Name: CaterpillarIllocon
// Dependencies: [19, 21, 19510, 19511, 19512, 7027, 6027, 2]
// Exports: CaterpillarIllocon

// Module 19509 (CaterpillarIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native from "react-native" /* 7027 */;
import _modDef19510 from "module_19510" /* 19510 */;
import _modDef19511 from "module_19511" /* 19511 */;
import _modDef19512 from "module_19512" /* 19512 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19510 };
obj[1] = obj2;
obj[2] = { uri: _modDef19511 };
({ uri: _modDef19511 });
obj[3] = { uri: _modDef19512 };
({ uri: _modDef19512 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/CaterpillarIllocon.native.tsx");

export function CaterpillarIllocon(size) {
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
