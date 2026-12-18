// Module ID: 20225
// Function ID: 20226
// Name: EclairUpsellPromoSheet
// Dependencies: [19, 17, 1071, 5176, 21, 5327, 575, 7762, 7789, 20223, 5864, 8369, 10183, 20224, 10916, 20217, 6968, 5869, 1114, 2]
// Exports: default

// Module 20225 (EclairUpsellPromoSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5176 */;
import openUserSettings from "openUserSettings" /* 8369 */;
import EclairAnnouncementUtils from "EclairAnnouncementUtils" /* 20223 */;
import react_mod from "react" /* 19 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5327 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let c9;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
let obj2;
let react = react_mod;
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
  let items5;
  let loading;
  let obj4;
  let obj5;
  let onPress;
  let ref;
  let ref2;
  let title;
  let tmp12;
  markAsDismissed = markAsDismissed.markAsDismissed;
  let analyticsLocations;
  react = undefined;
  onPress = undefined;
  const tmp = closure_10();
  const tmp2 = analyticsLocations(7762);
  analyticsLocations = tmp2(analyticsLocations(7789).ECLAIR_UPSELL).analyticsLocations;
  dependencyMap = react.useRef(ContentDismissActionType.AUTO_DISMISS);
  react = react.useRef(false);
  const items = [markAsDismissed];
  const callback = react.useCallback((arg0) => {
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
  let obj = markAsDismissed(5864);
  const unmountEffect = obj.useUnmountEffect(() => {
    callback(ref.current);
  });
  const items1 = [callback, analyticsLocations];
  const callback1 = react.useCallback(() => {
    let obj3;
    callback(ContentDismissActionType.TAKE_ACTION);
    const obj2 = { screen: metroRequire.PREMIUM, params: obj3 };
    obj3 = { analyticsLocations };
    const obj = openUserSettings;
    obj.openUserSettings(obj2);
  }, items1);
  const tmp6 = analyticsLocations(10183);
  const PREMIUM_UPSELL_FILE_UPLOAD = onPress.PREMIUM_UPSELL_FILE_UPLOAD;
  const items2 = [analyticsLocations(7789).ECLAIR_UPSELL];
  ({ loading, onPress } = tmp6(true, callback1, PREMIUM_UPSELL_FILE_UPLOAD, undefined, items2));
  const items3 = [onPress];
  const items4 = [callback];
  tmp6(true, callback1, PREMIUM_UPSELL_FILE_UPLOAD, undefined, items2);
  const callback2 = react.useCallback(() => {
    ref.current = ContentDismissActionType.TAKE_ACTION;
    onPress();
  }, items3);
  const callback3 = react.useCallback(() => {
    callback(ContentDismissActionType.USER_DISMISS);
  }, items4);
  let obj2 = markAsDismissed(20223);
  const eclairAnnouncementCopy = obj2.getEclairAnnouncementCopy(markAsDismissed(20224).EclairAnnouncementVariant.UPSELL);
  ({ title, body } = eclairAnnouncementCopy);
  let obj3 = { illustration: closure_9(callback, obj4), title, description: body, onDismiss: callback3, actions: closure_8(Button, obj5) };
  obj4 = { style: tmp.illustration, children: items5 };
  const PromoSheet = markAsDismissed(10916).PromoSheet;
  items5 = [closure_8(markAsDismissed(20217).FileUploadSpotIllustration, { accessible: false, resizeMode: "contain" }), closure_8(markAsDismissed(6968).Badge, { type: "beta", variant: "primary" })];
  obj5 = { grow: true, size: "lg", variant: "primary", loading, text: intl.string(markAsDismissed(1114).t["9CM5v9"]), onPress: tmp12 };
  Button = markAsDismissed(5869).Button;
  intl = markAsDismissed(1114).intl;
  tmp12 = null;
  if (!loading) {
    tmp12 = callback2;
  }
  return closure_8(PromoSheet, obj3);
};
