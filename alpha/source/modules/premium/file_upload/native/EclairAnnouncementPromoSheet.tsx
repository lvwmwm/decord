// Module ID: 20309
// Function ID: 20310
// Name: EclairAnnouncementPromoSheet
// Dependencies: [19, 17, 5245, 21, 5398, 575, 5934, 20310, 20311, 11004, 20304, 7038, 5939, 1114, 2]
// Exports: default

// Module 20309 (EclairAnnouncementPromoSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5245 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let hasOwnProperty;
let metroRequire;
let obj2;
const View = react_native.View;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let obj = { illustration: obj2 };
obj2 = { alignItems: "center", gap: nativeDefault.space.PX_16 };
let closure_7 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/premium/file_upload/native/EclairAnnouncementPromoSheet.tsx");

export default function EclairAnnouncementPromoSheet(markAsDismissed) {
  let Button;
  let body;
  let intl;
  let items2;
  let obj4;
  let obj5;
  let ref;
  let title;
  markAsDismissed = markAsDismissed.markAsDismissed;
  let callback;
  const tmp = closure_7();
  dependencyMap = callback.useRef(false);
  const items = [markAsDismissed];
  callback = callback.useCallback((arg0) => {
    if (!ref.current) {
      tmp.current = true;
      markAsDismissed(arg0);
    }
  }, items);
  const obj = markAsDismissed(5934);
  const unmountEffect = obj.useUnmountEffect(() => {
    callback(ContentDismissActionType.AUTO_DISMISS);
  });
  const items1 = [callback];
  const callback1 = callback.useCallback(() => {
    callback(ContentDismissActionType.USER_DISMISS);
  }, items1);
  const obj2 = markAsDismissed(20310);
  const eclairAnnouncementCopy = obj2.getEclairAnnouncementCopy(markAsDismissed(20311).EclairAnnouncementVariant.SUBSCRIBER);
  ({ title, body } = eclairAnnouncementCopy);
  const obj3 = { illustration: closure_6(View, obj4), title, description: body, onDismiss: callback1, actions: closure_5(Button, obj5) };
  obj4 = { style: tmp.illustration, children: items2 };
  const PromoSheet = markAsDismissed(11004).PromoSheet;
  items2 = [closure_5(markAsDismissed(20304).FileUploadSpotIllustration, { accessible: false, resizeMode: "contain" }), closure_5(markAsDismissed(7038).Badge, { type: "beta", variant: "primary" })];
  obj5 = { grow: true, size: "lg", variant: "primary", text: intl.string(markAsDismissed(1114).t["NX+WJN"]), onPress: callback1 };
  Button = markAsDismissed(5939).Button;
  intl = markAsDismissed(1114).intl;
  return closure_5(PromoSheet, obj3);
};
