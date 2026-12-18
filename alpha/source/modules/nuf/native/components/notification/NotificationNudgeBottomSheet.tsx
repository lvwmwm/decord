// Module ID: 19233
// Function ID: 19234
// Name: NotificationNudgeBottomSheet
// Dependencies: [19, 17, 13597, 1071, 5176, 21, 5327, 575, 1259, 5764, 13598, 10916, 15524, 6187, 5869, 1114, 2]
// Exports: default

// Module 19233 (NotificationNudgeBottomSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5176 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13598 */;
import react from "react" /* 19 */;
import NotificationPermissionConstants from "NotificationPermissionConstants" /* 13597 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5327 */;
import size from "module_2" /* 2 */;

let c10;
let c9;
let hasOwnProperty;
let metroRequire;
let obj2;
const View = react_native.View;
({ EventActionType: hasOwnProperty, NotificationNudgeAnalyticsAction: metroRequire } = NotificationPermissionConstants);
const AnalyticEvents = Constants.AnalyticEvents;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
({ jsx: c9, jsxs: c10 } = Fragment);
let obj = { illustration: obj2, buttons: { paddingTop: 0 } };
obj2 = { marginTop: nativeDefault.space.PX_24 };
let closure_11 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/nuf/native/components/notification/NotificationNudgeBottomSheet.tsx");

export default function NotificationNudgeBottomSheet(actionLocation) {
  let ButtonGroup;
  let body;
  let intl;
  let intl2;
  let items4;
  let obj2;
  let obj3;
  let title;
  actionLocation = actionLocation.actionLocation;
  const surface = actionLocation.surface;
  const markAsDismissed = actionLocation.markAsDismissed;
  const onHide = actionLocation.onHide;
  ({ title, body } = actionLocation);
  const tmp = closure_11();
  const items = [surface];
  const effect = onHide.useEffect(() => {
    const obj = AnalyticsUtilsDefault;
    const obj2 = { action: metroRequire.IMPRESSION, prompt_type: surface };
    obj.track(AnalyticEvents.CONTEXTUAL_REMINDER_ACTION, obj2);
  }, items);
  const items1 = [onHide];
  const callback = onHide.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet();
    if (onHide != null) {
      onHide();
    }
  }, items1);
  const items2 = [surface, actionLocation, callback, markAsDismissed];
  const items3 = [surface, callback, markAsDismissed];
  const callback1 = onHide.useCallback(() => {
    const obj = AnalyticsUtilsDefault;
    const obj2 = { action: metroRequire.ACCEPT, prompt_type: surface };
    obj.track(AnalyticEvents.CONTEXTUAL_REMINDER_ACTION, obj2);
    markAsDismissed(ContentDismissActionType.USER_DISMISS);
    const obj3 = NotificationPermissionUtil;
    const pushNotificationPermission = obj3.requestPushNotificationPermission(hasOwnProperty.ALLOW_TO_REQUEST, actionLocation, callback);
  }, items2);
  const callback2 = onHide.useCallback(() => {
    const obj = AnalyticsUtilsDefault;
    const obj2 = { action: metroRequire.DISMISS, prompt_type: surface };
    obj.track(AnalyticEvents.CONTEXTUAL_REMINDER_ACTION, obj2);
    markAsDismissed(ContentDismissActionType.USER_DISMISS);
    callback();
  }, items3);
  let obj = { illustration: closure_9(callback, obj2), title, description: body, actions: closure_10(ButtonGroup, obj3) };
  obj2 = { style: tmp.illustration, accessible: false, importantForAccessibility: "no-hide-descendants", children: closure_9(actionLocation(markAsDismissed[12]).BellSpotIllustration, { scale: 0.8, accessible: false }) };
  const PromoSheet = actionLocation(markAsDismissed[11]).PromoSheet;
  obj3 = { style: tmp.buttons, children: items4 };
  ButtonGroup = actionLocation(markAsDismissed[13]).ButtonGroup;
  const obj4 = { text: intl.string(actionLocation(markAsDismissed[15]).t["+7MDbQ"]), onPress: callback1 };
  const Button = actionLocation(markAsDismissed[14]).Button;
  intl = actionLocation(markAsDismissed[15]).intl;
  items4 = [closure_9(Button, obj4), ];
  const obj5 = { text: intl2.string(actionLocation(markAsDismissed[15]).t.L5eIZ2), onPress: callback2, variant: "secondary" };
  const Button2 = actionLocation(markAsDismissed[14]).Button;
  intl2 = actionLocation(markAsDismissed[15]).intl;
  items4[1] = closure_9(Button2, obj5);
  return closure_9(PromoSheet, obj);
};
