// Module ID: 20222
// Function ID: 20223
// Name: EclairAnnouncementPromoSheet
// Dependencies: [19, 17, 5176, 21, 5327, 575, 5864, 20223, 20224, 10916, 20217, 6968, 5869, 1114, 2]
// Exports: default

// Module 20222 (EclairAnnouncementPromoSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5176 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5327 */;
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
  const obj = markAsDismissed(5864);
  const unmountEffect = obj.useUnmountEffect(() => {
    callback(ContentDismissActionType.AUTO_DISMISS);
  });
  const items1 = [callback];
  const callback1 = callback.useCallback(() => {
    callback(ContentDismissActionType.USER_DISMISS);
  }, items1);
  const obj2 = markAsDismissed(20223);
  const eclairAnnouncementCopy = obj2.getEclairAnnouncementCopy(markAsDismissed(20224).EclairAnnouncementVariant.SUBSCRIBER);
  ({ title, body } = eclairAnnouncementCopy);
  const obj3 = { illustration: closure_6(View, obj4), title, description: body, onDismiss: callback1, actions: closure_5(Button, obj5) };
  obj4 = { style: tmp.illustration, children: items2 };
  const PromoSheet = markAsDismissed(10916).PromoSheet;
  items2 = [closure_5(markAsDismissed(20217).FileUploadSpotIllustration, { accessible: false, resizeMode: "contain" }), closure_5(markAsDismissed(6968).Badge, { type: "beta", variant: "primary" })];
  obj5 = { grow: true, size: "lg", variant: "primary", text: intl.string(markAsDismissed(1114).t["NX+WJN"]), onPress: callback1 };
  Button = markAsDismissed(5869).Button;
  intl = markAsDismissed(1114).intl;
  return closure_5(PromoSheet, obj3);
};
