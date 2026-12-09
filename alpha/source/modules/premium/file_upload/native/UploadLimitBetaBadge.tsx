// Module ID: 10200
// Function ID: 10201
// Name: UploadLimitBetaBadge
// Dependencies: [19, 17, 21, 5204, 575, 6833, 2]
// Exports: WithUploadLimitBetaBadge

// Module 10200 (UploadLimitBetaBadge)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Badge_Badge from "Badge/Badge" /* 6833 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5204 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
class UploadLimitBetaBadge {
  constructor() {
    return _false(Badge_Badge.Badge, { type: "beta", variant: "expressive" });
  }
}
const View = react_native.View;
({ jsx: c3, jsxs: closure_4 } = Fragment);
let obj = { withBadge: { flexDirection: "row", alignItems: "center", flexWrap: "wrap", flexShrink: 1, gap: nativeDefault.space.PX_10 } };
({ flexDirection: "row", alignItems: "center", flexWrap: "wrap", flexShrink: 1, gap: nativeDefault.space.PX_10 });
let closure_5 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/premium/file_upload/native/UploadLimitBetaBadge.tsx");

export { UploadLimitBetaBadge };
export function WithUploadLimitBetaBadge(children) {
  let items;
  children = children.children;
  let tmp2 = children;
  if (children.showBadge) {
    const obj = { style: tmp.withBadge, children: items };
    items = [children, _false(UploadLimitBetaBadge, {})];
    tmp2 = React3(View, obj);
  }
  return tmp2;
}
