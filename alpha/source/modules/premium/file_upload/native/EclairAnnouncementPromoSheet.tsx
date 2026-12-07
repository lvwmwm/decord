// Module ID: 19764
// Function ID: 19765
// Name: EclairAnnouncementPromoSheet
// Dependencies: [19, 17, 5032, 21, 5186, 575, 5717, 19765, 19766, 10732, 19759, 6816, 5722, 1113, 2]
// Exports: default

// Module 19764 (EclairAnnouncementPromoSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5032 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5186 */;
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
  const obj = markAsDismissed(5717);
  const unmountEffect = obj.useUnmountEffect(() => {
    callback(ContentDismissActionType.AUTO_DISMISS);
  });
  const items1 = [callback];
  const callback1 = callback.useCallback(() => {
    callback(ContentDismissActionType.USER_DISMISS);
  }, items1);
  const obj2 = markAsDismissed(19765);
  const eclairAnnouncementCopy = obj2.getEclairAnnouncementCopy(markAsDismissed(19766).EclairAnnouncementVariant.SUBSCRIBER);
  ({ title, body } = eclairAnnouncementCopy);
  const obj3 = { illustration: closure_6(View, obj4), title, description: body, onDismiss: callback1, actions: closure_5(Button, obj5) };
  obj4 = { style: tmp.illustration, children: items2 };
  const PromoSheet = markAsDismissed(10732).PromoSheet;
  items2 = [closure_5(markAsDismissed(19759).FileUploadSpotIllustration, { accessible: false, resizeMode: "contain" }), closure_5(markAsDismissed(6816).Badge, { type: "beta", variant: "expressive" })];
  obj5 = { grow: true, size: "lg", variant: "primary", text: intl.string(markAsDismissed(1113).t["NX+WJN"]), onPress: callback1 };
  Button = markAsDismissed(5722).Button;
  intl = markAsDismissed(1113).intl;
  return closure_5(PromoSheet, obj3);
};
