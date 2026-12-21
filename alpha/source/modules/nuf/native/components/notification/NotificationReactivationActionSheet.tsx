// Module ID: 20682
// Function ID: 20683
// Name: NotificationReactivationActionSheet
// Dependencies: [19, 13714, 1071, 21, 5299, 575, 1259, 13715, 5736, 10889, 6023, 20683, 1114, 6159, 5841, 2]
// Exports: default

// Module 20682 (NotificationReactivationActionSheet)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import FastImageDefault from "FastImage" /* 6023 */;
import NotificationPermissionConstants from "NotificationPermissionConstants" /* 13714 */;
import NotificationPermissionUtil from "NotificationPermissionUtil" /* 13715 */;
import AssetRegistryDefault from "AssetRegistry" /* 20683 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
let obj2;
const EventActionType = NotificationPermissionConstants.EventActionType;
const AnalyticEvents = Constants.AnalyticEvents;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let obj = { image: obj2, buttons: { paddingTop: 0 } };
obj2 = { marginTop: nativeDefault.space.PX_24, height: 120 };
let closure_8 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/nuf/native/components/notification/NotificationReactivationActionSheet.tsx");

export default function NotificationReactivationActionSheet(location) {
  let ButtonGroup;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items2;
  let obj2;
  let obj3;
  let tmp4;
  const _location = location.location;
  const tmp = closure_8();
  const items = [_location];
  const items1 = [_location];
  const callback = react.useCallback(() => {
    let obj = NotificationPermissionUtil;
    const pushNotificationPermission = obj.requestPushNotificationPermission(EventActionType.ALLOW_TO_REQUEST, _location, () => {
      const obj = closure_1_1(closure_1_2[8]);
      obj.hideActionSheet();
    });
  }, items);
  const callback1 = react.useCallback(() => {
    const SKIP_STEP = EventActionType.SKIP_STEP;
    const obj = AnalyticsUtilsDefault;
    const obj2 = { action_type: SKIP_STEP, action_location: _location, permission_granted: "backgroundColor" };
    obj.track(AnalyticEvents.NOTIFICATION_PERMISSION_PREPROMPT_ACKED, obj2);
    const obj3 = ActionSheetActionCreatorsDefault;
    obj3.hideActionSheet();
  }, items1);
  let obj = { illustration: closure_6(tmp4, obj2), title: intl.string(_location(1114).t.a4bgO0), description: intl2.string(_location(1114).t["rW5gw/"]), actions: closure_7(ButtonGroup, obj3) };
  const PromoSheet = _location(10889).PromoSheet;
  obj2 = { style: tmp.image, source: AssetRegistryDefault, resizeMode: "contain", accessible: false, importantForAccessibility: "no-hide-descendants" };
  tmp4 = FastImageDefault;
  intl = _location(1114).intl;
  intl2 = _location(1114).intl;
  obj3 = { style: tmp.buttons, children: items2 };
  ButtonGroup = _location(6159).ButtonGroup;
  const obj4 = { text: intl3.string(_location(1114).t.a4bgO0), onPress: callback };
  const Button = _location(5841).Button;
  intl3 = _location(1114).intl;
  items2 = [closure_6(Button, obj4), ];
  const obj5 = { text: intl4.string(_location(1114).t["/L3kom"]), onPress: callback1, variant: "secondary" };
  const Button2 = _location(5841).Button;
  intl4 = _location(1114).intl;
  items2[1] = closure_6(Button2, obj5);
  return closure_6(PromoSheet, obj);
};
