// Module ID: 19767
// Function ID: 19768
// Name: EclairUpsellPromoSheet
// Dependencies: [19, 17, 1071, 5032, 21, 5186, 575, 19765, 5717, 8204, 10003, 19766, 10732, 19759, 6816, 5722, 1113, 2]
// Exports: default

// Module 19767 (EclairUpsellPromoSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5032 */;
import openUserSettings from "openUserSettings" /* 8204 */;
import usePremiumFeatureUpsellGetNitroDefault from "usePremiumFeatureUpsellGetNitro" /* 10003 */;
import EclairAnnouncementUtils from "EclairAnnouncementUtils" /* 19765 */;
import react from "react" /* 19 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let dependencyMap, importDefault;

let c9;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
let obj2;
const View = react_native.View;
({ AnalyticsPages: hasOwnProperty, UserSettingsSections: metroRequire } = Constants);
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let obj = { illustration: obj2 };
obj2 = { alignItems: "center", gap: nativeDefault.space.PX_16 };
let closure_10 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/premium/file_upload/native/EclairUpsellPromoSheet.tsx");

export default function EclairUpsellPromoSheet(markAsDismissed) {
  let Button;
  let body;
  let intl;
  let items4;
  let loading;
  let obj4;
  let obj5;
  let onPress;
  let ref;
  let ref2;
  let title;
  let tmp10;
  markAsDismissed = markAsDismissed.markAsDismissed;
  let callback;
  onPress = undefined;
  const tmp = closure_10();
  importDefault = callback.useRef(ContentDismissActionType.AUTO_DISMISS);
  dependencyMap = callback.useRef(false);
  const items = [markAsDismissed];
  callback = callback.useCallback((arg0) => {
    if (!ref2.current) {
      tmp.current = true;
      const tmp4 = arg0 !== ContentDismissActionType.TAKE_ACTION && ref.current !== tmp3.TAKE_ACTION;
      if (!tmp4) {
        const obj = EclairAnnouncementUtils;
        const result = obj.dismissEclairAnnouncementAfterUpsellAction();
      }
      markAsDismissed(arg0);
    }
  }, items);
  let obj = markAsDismissed(5717);
  const unmountEffect = obj.useUnmountEffect(() => {
    callback(ref.current);
  });
  const items1 = [callback];
  const callback1 = callback.useCallback(() => {
    callback(ContentDismissActionType.TAKE_ACTION);
    const obj = openUserSettings;
    const obj2 = { screen: metroRequire.PREMIUM };
    obj.openUserSettings(obj2);
  }, items1);
  ({ loading, onPress } = usePremiumFeatureUpsellGetNitroDefault(true, callback1, constants.PREMIUM_UPSELL_FILE_UPLOAD));
  const items2 = [onPress];
  const items3 = [callback];
  const tmp5 = usePremiumFeatureUpsellGetNitroDefault(true, callback1, constants.PREMIUM_UPSELL_FILE_UPLOAD);
  const callback2 = callback.useCallback(() => {
    ref.current = ContentDismissActionType.TAKE_ACTION;
    onPress();
  }, items2);
  const callback3 = callback.useCallback(() => {
    callback(ContentDismissActionType.USER_DISMISS);
  }, items3);
  let obj2 = markAsDismissed(19765);
  const eclairAnnouncementCopy = obj2.getEclairAnnouncementCopy(markAsDismissed(19766).EclairAnnouncementVariant.UPSELL);
  ({ title, body } = eclairAnnouncementCopy);
  const obj3 = { illustration: closure_9(onPress, obj4), title, description: body, onDismiss: callback3, actions: closure_8(Button, obj5) };
  obj4 = { style: tmp.illustration, children: items4 };
  const PromoSheet = markAsDismissed(10732).PromoSheet;
  items4 = [closure_8(markAsDismissed(19759).FileUploadSpotIllustration, { accessible: false, resizeMode: "contain" }), closure_8(markAsDismissed(6816).Badge, { type: "beta", variant: "expressive" })];
  obj5 = { grow: true, size: "lg", variant: "primary", loading, text: intl.string(markAsDismissed(1113).t["9CM5v9"]), onPress: tmp10 };
  Button = markAsDismissed(5722).Button;
  intl = markAsDismissed(1113).intl;
  tmp10 = null;
  if (!loading) {
    tmp10 = callback2;
  }
  return closure_8(PromoSheet, obj3);
};
