// Module ID: 19722
// Function ID: 19723
// Name: SpiderIllocon
// Dependencies: [19, 21, 19723, 19724, 19725, 7122, 6121, 2]

// Module 19722 (SpiderIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef19723 from "module_19723" /* 19723 */;
import _modDef19724 from "module_19724" /* 19724 */;
import _modDef19725 from "module_19725" /* 19725 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class SpiderIllocon {
  constructor(size) {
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
    obj2 = num(7122);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19723 };
obj[1] = obj2;
obj[2] = { uri: _modDef19724 };
({ uri: _modDef19724 });
obj[3] = { uri: _modDef19725 };
SpiderIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef19725 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/SpiderIllocon.native.tsx");

export { SpiderIllocon };
