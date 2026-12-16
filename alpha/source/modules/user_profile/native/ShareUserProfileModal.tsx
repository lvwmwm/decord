// Module ID: 15883
// Function ID: 15884
// Name: ShareUserProfileModal
// Dependencies: [5, 32, 19, 17, 9105, 9106, 21, 5310, 575, 14867, 2126, 5753, 1114, 15882, 15884, 15885, 1258, 9129, 5871, 6022, 9164, 5742, 5743, 7771, 6021, 1501, 1382, 9167, 7991, 6036, 10700, 13963, 13973, 2]
// Exports: default

// Module 15883 (ShareUserProfileModal)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl5 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import HapticUtils from "HapticUtils" /* 5742 */;
import haptics_HapticFeedbackTypesDefault from "haptics/HapticFeedbackTypes" /* 5743 */;
import ToastUtils from "ToastUtils" /* 6021 */;
import LinkIcon from "LinkIcon" /* 6036 */;
import ClipboardUtils from "ClipboardUtils" /* 7771 */;
import HeaderActionButton2 from "HeaderActionButton" /* 7991 */;
import ForwardConstants from "ForwardConstants" /* 9105 */;
import UserRowConstants from "UserRowConstants" /* 9106 */;
import getUserProfileLinkDefault from "getUserProfileLink" /* 15884 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let _undefined, c3, dependencyMap;

let c10;
let c9;
let obj2;
let _slicedToArray = _slicedToArray_mod;
const View = react_native.View;
const MAX_DESTINATION_COUNT = ForwardConstants.MAX_DESTINATION_COUNT;
const UserRowModes = UserRowConstants.UserRowModes;
({ jsx: c9, jsxs: c10 } = Fragment);
let obj = { container: obj2 };
obj2 = { flex: 1, display: "flex", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
let closure_11 = createStyles.createStyles(obj);
let closure_12 = [];
let result = size.fileFinishedImporting("modules/user_profile/native/ShareUserProfileModal.tsx");

export default function ShareUserProfileModal(userId) {
  let c2;
  let first;
  let formatToPlainStringResult;
  let intl;
  let items4;
  let items5;
  let onPress;
  let stringResult;
  let tmp18;
  let tmp4;
  let tmp6;
  userId = userId.userId;
  let initialSelectedDestinations = userId.initialSelectedDestinations;
  if (initialSelectedDestinations === undefined) {
    initialSelectedDestinations = closure_12;
  }
  dependencyMap = undefined;
  first = undefined;
  _slicedToArray = undefined;
  let height;
  let tmp = closure_11();
  const items = [userId];
  let memo = height.useMemo(() => getUserProfileLinkDefault(userId), items);
  const tmp3 = _slicedToArray(height.useState(false), 2);
  [tmp4, c2] = tmp3;
  [first, tmp6] = height.useState(initialSelectedDestinations);
  const items1 = [first, memo, userId];
  const items2 = [memo];
  const callback = height.useCallback(first(function*(arg0, value) {
    let c2;
    let closure_0;
    let closure_1;
    let intl;
    function showShareUserProfileFailedAlert(userId, failedDestinations) {
      let intl;
      let intl2;
      let obj2;
      const initialSelectedDestinations = failedDestinations;
      const lazyResult = React.lazy(() => userId(paths[10])(paths[9], paths.paths));
      let obj = {
        title: intl.string(userId(paths[12]).t.dA1gbw),
        content: intl2.formatToPlainString(userId(paths[12]).t.thm88D, obj2),
        failedDestinations,
        onRetry() {
          const obj = closure_2_0(closure_2_2[13]);
          const obj2 = { userId, initialSelectedDestinations };
          return obj.openShareUserProfileModal(obj2);
        }
      };
      const openAlert = userId(paths[11]).openAlert;
      userId(paths[11]);
      intl = userId(paths[12]).intl;
      intl2 = userId(paths[12]).intl;
      obj2 = { count: failedDestinations.length };
      openAlert("share-user-profile-failed-alert-modal", closure_9(lazyResult, obj));
    }
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        let tmp;
        let failedDestinations;
        c3 = 2;
        if (0 === _undefined) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            tmp = undefined;
            memo = undefined;
            failedDestinations = undefined;
            _undefined(true);
            const obj9 = tmp(_undefined[15]);
            _undefined = 1;
            c3 = 1;
            const obj6 = { value: obj9.resolveUserProfileShareDestinations(first), done: false };
            return obj6;
          }
        } else {
          if (1 === _undefined) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              tmp = value;
              const mapped = tmp.map((channelId) => channelId.channelId);
              memo = mapped.filter(tmp(_undefined[16]).isNotNullish);
              const obj14 = tmp(_undefined[13]);
              const result = obj14.closeShareUserProfileModal();
              if (1 === memo.length) {
                const obj8 = { channelId: memo[0] };
                const obj5 = memo(_undefined[17]);
                _undefined = 2;
                c3 = 1;
                const obj10 = { value: obj5.fetchMessages(obj8), done: false };
                return obj10;
              }
            }
          } else if (2 === _undefined) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj11 = { value, done: true };
              return obj11;
            } else {
              let obj2 = tmp(_undefined[18]);
              obj2.transitionToChannel(memo[0], { navigationReplace: true, openTextInVoiceIfVoiceChannel: true });
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            let obj = { value, done: true };
            return obj;
          } else {
            failedDestinations = value.failedDestinations;
            if (failedDestinations.length > 0) {
              showShareUserProfileFailedAlert(closure_129_0, failedDestinations);
            } else {
              const obj12 = { text: intl.string(tmp(_undefined[12]).t.kwmYkt), icon: memo(_undefined[20]) };
              const open = memo(_undefined[19]).open;
              const tmp41 = memo(_undefined[19]);
              intl = tmp(_undefined[12]).intl;
              open("SHARE_USER_PROFILE_SUCCESS", obj12);
            }
            c3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
          _undefined = 3;
          c3 = 1;
          const obj13 = { value: memo(_undefined[15])(tmp, closure_129_1), done: false };
          return obj13;
        }
      } catch (tmp32) {
        c3 = 3;
        throw tmp32;
      }
    }
  }), items1);
  _slicedToArray = height.useCallback(() => {
    const obj = HapticUtils;
    const result = obj.triggerHapticFeedback(haptics_HapticFeedbackTypesDefault.IMPACT_LIGHT);
    const obj2 = ClipboardUtils;
    obj2.copy(memo);
    const obj3 = ToastUtils;
    obj3.presentLinkCopied();
  }, items2);
  height = memo(1501)({ ignoreKeyboard: true }).height;
  const items3 = [height];
  let obj = {
    style: height.useMemo(() => {
      height = "100%";
      PlatformUtils;
      return { height };
    }, items3),
    children: items4
  };
  let obj2 = {
    title: intl.string(userId(1114).t["sFN1/M"]),
    subtitleColor: "text-feedback-warning",
    subtitle: formatToPlainStringResult,
    headerRight(arg0) {
      let intl;
      const obj = { onPress, accessibilityLabel: intl.string(intl5.t.WqhZss), IconComponent: LinkIcon.LinkIcon };
      const HeaderActionButton = HeaderActionButton2.HeaderActionButton;
      const merged = Object.assign(arg0);
      intl = intl5.intl;
      return React4(HeaderActionButton, obj);
    },
    onClose: tmp16(15882).closeShareUserProfileModal
  };
  const tmp15 = memo(9167);
  intl = userId(1114).intl;
  formatToPlainStringResult = undefined;
  const tmp7 = MAX_DESTINATION_COUNT;
  if (length >= MAX_DESTINATION_COUNT) {
    let intl2 = tmp16(1114).intl;
    let obj3 = { count: tmp7 };
    formatToPlainStringResult = intl2.formatToPlainString(tmp16(1114).t["3Fbkir"], obj3);
  }
  items4 = [tmp14(tmp15, obj2), ];
  let obj4 = { style: tmp.container, children: items5 };
  items5 = [tmp14(tmp10(10700), { absolute: true }), , ];
  let obj5 = { disableGradient: true, disableStickySections: true, initialSelectedDestinations, insetEnd: 0, onSelectedDestinationChange: tmp6, rowMode: UserRowModes.TOGGLE, disableSelection: tmp8 };
  items5[1] = closure_9(memo(13963), obj5);
  let obj6 = { disabled: tmp4, floatingBackgroundColor: tmp.container.backgroundColor, isVisible: length > 0, loading: tmp4, onPress: tmp18, text: stringResult };
  tmp18 = undefined;
  const ModalFloatingAction = tmp16(13973).ModalFloatingAction;
  if (!tmp4) {
    tmp18 = callback;
  }
  if (1 === first.length) {
    const intl4 = tmp16(1114).intl;
    stringResult = intl4.string(tmp16(1114).t.TXNS7S);
  } else {
    const intl3 = tmp16(1114).intl;
    let obj7 = { count: first.length };
    stringResult = intl3.formatToPlainString(tmp16(1114).t.jWtYUm, obj7);
  }
  items5[2] = closure_9(ModalFloatingAction, obj6);
  items4[1] = closure_10(View, obj4);
  return closure_10(View, obj);
};
