// Module ID: 16587
// Function ID: 16588
// Name: UserProfileClipsWidgetNotice
// Dependencies: [19, 21, 1113, 14877, 15000, 8036, 2]
// Exports: default

// Module 16587 (UserProfileClipsWidgetNotice)
import Fragment from "Fragment" /* 21 */;
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 14877 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 15000 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const jsx = Fragment.jsx;
const ClipsWidgetNoticeVariant = { EDIT: "EDIT", REORDER: "REORDER" };
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileClipsWidgetNotice.tsx");

export default function _default(variant) {
  let closure_0;
  let obj;
  variant = variant.variant;
  const tmp2 = useUserProfileWidgetsDefault(variant.userId);
  _require = tmp2;
  const items = [tmp2];
  let tmp4Result = null;
  if (react.useMemo(() => {
    const obj = BoardWidgetUtils;
    return obj.hasClipsGalleryWidget(closure_0);
  }, items)) {
    let stringResult;
    const InlineNotice = require("InlineNotice").InlineNotice;
    const tmp4 = jsx;
    if (obj.EDIT === variant) {
      const intl2 = tmp5(1113).intl;
      stringResult = intl2.string(tmp5(1113).t.YNkH4t);
    } else if (tmp6.REORDER === variant) {
      const intl = tmp5(1113).intl;
      stringResult = intl.string(tmp5(1113).t.kHGYj3);
    }
    obj = { type: "info", role: "none", message: stringResult };
    tmp4Result = tmp4(InlineNotice, obj);
  }
  return tmp4Result;
};
export { ClipsWidgetNoticeVariant };
