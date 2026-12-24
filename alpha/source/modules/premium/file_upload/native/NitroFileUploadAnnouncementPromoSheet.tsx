// Module ID: 20317
// Function ID: 20318
// Name: NitroFileUploadAnnouncementPromoSheet
// Dependencies: [19, 17, 5245, 21, 5398, 575, 5934, 11007, 20318, 1114, 3039, 5939, 2]
// Exports: default

// Module 20317 (NitroFileUploadAnnouncementPromoSheet)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5245 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

let obj2;
const View = react_native.View;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
const jsx = Fragment.jsx;
let obj = { illustration: obj2 };
obj2 = { paddingTop: nativeDefault.space.PX_12 };
let closure_7 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/premium/file_upload/native/NitroFileUploadAnnouncementPromoSheet.tsx");

export default function NitroFileUploadAnnouncementPromoSheet(markAsDismissed) {
  let intl3;
  let ref;
  markAsDismissed = markAsDismissed.markAsDismissed;
  const tmp = closure_7();
  importDefault = react.useRef(false);
  const items = [markAsDismissed];
  const callback = react.useCallback((arg0) => {
    if (!ref.current) {
      tmp.current = true;
      markAsDismissed(arg0);
    }
  }, items);
  const obj = markAsDismissed(callback[6]);
  const unmountEffect = obj.useUnmountEffect(() => {
    callback(ContentDismissActionType.AUTO_DISMISS);
  });
  const items1 = [callback];
  const callback1 = react.useCallback(() => {
    callback(ContentDismissActionType.USER_DISMISS);
  }, items1);
  const PromoSheet = markAsDismissed(callback[7]).PromoSheet;
  const intl = markAsDismissed(callback[9]).intl;
  const intl2 = markAsDismissed(callback[9]).intl;
  ({ grow: true, size: "lg", variant: "primary", text: intl3.string(markAsDismissed(callback[9]).t["NX+WJN"]), onPress: callback1 });
  const Button = markAsDismissed(callback[11]).Button;
  intl3 = markAsDismissed(callback[9]).intl;
  return <PromoSheet illustration={null} title={intl.string(require("module_3039").IyCdAU)} description={intl2.string(require("module_3039").LhfXZN)} onDismiss={callback1} actions={null} />;
};
