// Module ID: 19630
// Function ID: 19631
// Name: CaterpillarIllocon
// Dependencies: [19, 21, 19631, 19632, 19633, 7052, 6051, 2]
// Exports: CaterpillarIllocon

// Module 19630 (CaterpillarIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6051 */;
import react_native from "react-native" /* 7052 */;
import _modDef19631 from "module_19631" /* 19631 */;
import _modDef19632 from "module_19632" /* 19632 */;
import _modDef19633 from "module_19633" /* 19633 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19631 };
obj[1] = obj2;
obj[2] = { uri: _modDef19632 };
({ uri: _modDef19632 });
obj[3] = { uri: _modDef19633 };
({ uri: _modDef19633 });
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
  obj2 = num(7052);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
