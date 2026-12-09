// Module ID: 20926
// Function ID: 20927
// Name: AppShare
// Dependencies: [32, 19, 17, 6019, 16238, 502, 1071, 13315, 21, 504, 5858, 1381, 6543, 16244, 13318, 9686, 1630, 8941, 1258, 5719, 5618, 16408, 20927, 15252, 7354, 19718, 19791, 5636, 2]
// Exports: default

// Module 20926 (AppShare)
import react_native from "react-native" /* 17 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import actions_AlertActionCreatorsDefault from "actions/AlertActionCreators" /* 5618 */;
import useMountEffectDefault from "useMountEffect" /* 5719 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5858 */;
import react_nativeDefault from "react-native" /* 8941 */;
import TTIAnalyticsUtils from "TTIAnalyticsUtils" /* 9686 */;
import Constants2 from "Constants" /* 13315 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16244 */;
import AppContainerDefault from "AppContainer" /* 16408 */;
import AppToastContainerDefault from "AppToastContainer" /* 19791 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AnalyticsTrackingStore from "stores/AnalyticsTrackingStore" /* 6019 */;
import ShareStore from "ShareStore" /* 16238 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let c10;
let c9;
const BackHandler = react_native.BackHandler;
const AnalyticEvents = Constants.AnalyticEvents;
let closure_8 = Constants2.MultiAccountSwitchLocation;
({ jsx: c9, jsxs: c10 } = Fragment);
const share = "share";
const result = size.fileFinishedImporting("modules/share/native/AppShare.tsx");

export default function AppShare(targetUserId) {
  let attachments;
  let closure_2;
  let exitApp;
  let first;
  let items5;
  let text;
  let tmp24Result;
  let tmp26;
  _require = targetUserId;
  targetUserId = targetUserId.targetUserId;
  first = undefined;
  closure_2 = undefined;
  let closure_3;
  let obj = react;
  let tmp = _slicedToArray;
  [first, closure_2] = react.useState(false);
  let tmp4 = null == targetUserId;
  const useState = react.useState;
  if (!tmp4) {
    tmp4 = AuthenticationStore.getId() === targetUserId;
  }
  const tmpResult = tmp(useState(tmp4), 2);
  closure_3 = tmpResult[1];
  const items = [first];
  const first1 = tmpResult[0];
  const effect = obj.useEffect(() => {
    const tmp = first;
    if (!tmp) {
      const obj = AccessibilityManagerDefault;
      obj.init();
      closure_2(true);
    }
  }, items);
  const items1 = [targetUserId];
  const effect1 = obj.useEffect(() => {
    const tmp2 = null != targetUserId && authStore.getId() !== tmp;
    if (tmp2) {
      const _setTimeout = setTimeout;
      const timerId = setTimeout(() => {
        const obj = targetUserId(closure_2[14]);
        const switchAccountResult = obj.switchAccount(closure_1_0, false, constants.SHARE_EXTENSION);
        switchAccountResult.then(() => {
          closure_1_3(true);
        });
      }, 18);
    }
  }, items1);
  if (first) {
    first = first1;
  }
  let obj2 = require("get initialized");
  const items2 = [AuthenticationStore];
  const stateFromStores = obj2.useStateFromStores(items2, () => authStore.isAuthenticated());
  const items3 = [stateFromStores];
  const effect2 = obj.useEffect(() => {
    const tmp = stateFromStores;
    if (tmp) {
      const obj = AuthenticationActionCreatorsDefault;
      obj.startSession(authStore.getToken());
      const obj2 = stateFromStores(dependencyMap[11]);
      const tmp2 = importDefault;
      const tmp3 = dependencyMap;
      if (obj2.isAndroid()) {
        const tmp2Result = tmp2(tmp3[12]);
        const notificationAuthorization = tmp2Result.requestNotificationAuthorization();
      }
    }
  }, items3);
  ({ text, attachments } = targetUserId);
  let tmp14 = null;
  const obj3 = require("PlatformUtils");
  if (obj3.isAndroid()) {
    tmp14 = null;
    if (first) {
      let str = "signed-out";
      if (stateFromStores) {
        if (null == text) {
          let tmp15 = "unreadable";
          str = tmp15;
        }
        tmp15 = null;
      }
      tmp14 = str;
    }
  }
  const tmp10Result = require("MetaQuestUtils");
  if (tmp10Result.isMetaQuest()) {
    exitApp = react_nativeDefault.close;
  } else {
    exitApp = BackHandler.exitApp;
  }
  const items4 = [targetUserId.attachments.length, targetUserId.text];
  const effect3 = obj.useEffect(() => {
    let tmp3 = null != targetUserId.text;
    const track = AnalyticsUtilsDefault.track;
    const EXTERNAL_SHARE_OPENED = AnalyticEvents.EXTERNAL_SHARE_OPENED;
    AnalyticsUtilsDefault;
    if (tmp3) {
      tmp3 = tmp2.text.length > 0;
    }
    const obj = { has_content: tmp3, has_attachment: targetUserId.attachments.length > 0 };
    track(EXTERNAL_SHARE_OPENED, obj);
  }, items4);
  useMountEffectDefault(() => {
    const obj = actions_AlertActionCreatorsDefault;
    obj.closeAll();
    const attachments = targetUserId.attachments;
    const length = targetUserId.attachments.length;
    const mapped = attachments.map((mimeType) => {
      let str = mimeType.mimeType;
      if (str == null) {
        str = "unknown";
      }
      return str;
    });
    const obj2 = TTIAnalyticsUtils;
    obj2.trackAppUIViewed("share", { share_num_attachments: length, share_attachment_mimetypes: mapped });
  });
  const obj4 = { appEntryKey: share, children: items5 };
  const tmp21 = closure_10;
  const tmp22 = AppContainerDefault;
  if (null != tmp14) {
    const obj5 = { reason: tmp14, onClose: exitApp };
    tmp24Result = closure_9(tmp19(20927), obj5);
    tmp26 = closure_9;
  } else if (first) {
    const obj6 = { appEntryKey: share, sharedContent: targetUserId, onClose: exitApp };
    tmp24Result = tmp24(tmp19(15252), obj6);
    tmp26 = tmp24;
  } else {
    tmp24Result = tmp24(tmp10(7354).SceneLoadingIndicator, {});
    tmp26 = tmp24;
  }
  items5 = [tmp24Result, tmp26(require("MainShared").ActionSheetContainer, { appEntryKey: share }), tmp26(AppToastContainerDefault, { appChrome: false }), tmp26(require("AlertModal").AlertModalContainer, {})];
  return tmp21(tmp22, obj4);
};
