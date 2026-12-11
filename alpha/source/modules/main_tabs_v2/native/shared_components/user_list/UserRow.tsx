// Module ID: 10616
// Function ID: 10617
// Name: UserRow
// Dependencies: [5, 19, 17, 5243, 2171, 9817, 5091, 5623, 5184, 9023, 1071, 21, 1361, 5242, 575, 8012, 38, 10617, 6636, 5952, 10618, 10619, 8015, 9818, 504, 1188, 5762, 5297, 10623, 7666, 9932, 1113, 10644, 10645, 6879, 5776, 2160, 9110, 6795, 5813, 2125, 10647, 10648, 10137, 6733, 8467, 6547, 9366, 10462, 9296, 10650, 9377, 10651, 6855, 10670, 6856, 2]

// Module 10616 (UserRow)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import intl14 from "intl" /* 1113 */;
import asyncRequire from "asyncRequire" /* 2125 */;
import utils_StringUtils from "utils/StringUtils" /* 2160 */;
import UserUtils from "UserUtils" /* 5297 */;
import Text_Text from "Text/Text" /* 5762 */;
import components_Button_Button from "components/Button/Button" /* 5776 */;
import ToastUtils from "ToastUtils" /* 5952 */;
import ChatIcon from "ChatIcon" /* 6795 */;
import CheckmarkLargeIcon from "CheckmarkLargeIcon" /* 6879 */;
import ChannelActionCreatorsDefault from "ChannelActionCreators" /* 8012 */;
import RelationshipActionCreatorsDefault from "RelationshipActionCreators" /* 8015 */;
import UserRowConstants from "UserRowConstants" /* 9023 */;
import PhoneCallIcon from "PhoneCallIcon" /* 9110 */;
import FriendSuggestionActionCreatorsDefault from "FriendSuggestionActionCreators" /* 9818 */;
import BoostGemIcon2 from "BoostGemIcon" /* 10137 */;
import PeopleUtilsDefault from "PeopleUtils" /* 10618 */;
import GameRelationshipActionCreatorsDefault from "GameRelationshipActionCreators" /* 10619 */;
import ActivityStatusDefault from "ActivityStatus" /* 10623 */;
import ActionButtonDefault from "ActionButton" /* 10644 */;
import XLargeIcon from "XLargeIcon" /* 10645 */;
import CrownIcon2 from "CrownIcon" /* 10648 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5243 */;
import ApplicationStore from "ApplicationStore" /* 2171 */;
import FriendSuggestionStore from "FriendSuggestionStore" /* 9817 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import PresenceStore from "PresenceStore" /* 5623 */;
import RelationshipStore from "RelationshipStore" /* 5184 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "utils/PlatformUtils" /* 1361 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

const UserUtilsDefault = UserUtils;
let _private, body, ensurePrivateChannelResult, v0;

let closure_14;
let closure_15;
let closure_16;
let closure_17;
let closure_18;
let map1;
let obj3;
let obj4;
let tmp2;
const native = tmp2(1188);
function handleCall() {
  return obj(...arguments);
}
let obj = function _handleCall() {
  obj = _asyncToGenerator(async (arg0) => {
    let closure_3;
    const user = arg0;
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let tmp44;
        try {
          let closure_1;
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              let closure_2 = tmp;
              closure_1 = undefined;
              _private = undefined;
              tmp44 = undefined;
              v0 = 1;
              const obj6 = ChannelActionCreatorsDefault;
              ensurePrivateChannelResult = obj6.ensurePrivateChannel(user.id);
              c5 = 2;
              c6 = 1;
              return { value: ensurePrivateChannelResult, done: false };
            }
          } else {
            if (1 === c5) {
              v0 = 0;
              body = tmp44;
              ensurePrivateChannelResult = undefined;
              if (body != null) {
                body = body.body;
                if (body != null) {
                  ensurePrivateChannelResult = body.code;
                }
              }
              if (ensurePrivateChannelResult === closure_130_13.QUARANTINED) {
                ensurePrivateChannelResult = closure_130_1;
                closure_130_1(closure_130_2[18])();
              }
              ensurePrivateChannelResult = closure_130_0(closure_130_2[19]).presentPrivateChannelOpenFailed;
              closure_130_0(closure_130_2[19]);
              const result = ensurePrivateChannelResult(body);
            } else {
              if (2 === c5) {
                if (arg0 === 1) {
                  c6 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  v0 = 0;
                  c6 = 3;
                  return { value, done: true };
                } else {
                  closure_1 = value;
                  ensurePrivateChannelResult = closure_130_9.getChannel(closure_1);
                  _private = ensurePrivateChannelResult;
                  if (null != _private) {
                    const tmp9 = closure_130_1(closure_130_2[16]);
                    tmp9(_private.isPrivate(), "must be a DM");
                    tmp44 = closure_130_1(closure_130_2[17])(_private, false);
                    ensurePrivateChannelResult = tmp44.onPress;
                    v0 = ensurePrivateChannelResult;
                    if (!tmp44.inCall) {
                      v0();
                    }
                    const obj8 = { recipientIds: user.id };
                    const obj2 = closure_130_1(closure_130_2[15]);
                    ensurePrivateChannelResult = obj2.openPrivateChannel(obj8);
                    c5 = 3;
                    c6 = 1;
                    return { value: ensurePrivateChannelResult, done: false };
                  }
                }
              } else if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                v0 = 0;
                c6 = 3;
                return { value, done: true };
              }
              v0 = 0;
            }
            c6 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp44) {
          if (0 === v0) {
            c6 = 3;
            throw tmp44;
          } else {
            c5 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
function UserRowSubLabel(arg0) {
  let animate;
  let guildId;
  let isGameRelationship;
  let items1;
  let obj6;
  let tmp2Result;
  let tmp9;
  let type;
  let user;
  ({ user, type, applicationId: require } = arg0);
  ({ animate, isGameRelationship, guildId } = arg0);
  const tmp = closure_22();
  const items = [ApplicationStore];
  obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => ApplicationStore.getApplication(require));
  if (type !== constants.PENDING_INCOMING) {
    if (type !== constants.SUGGESTION) {
      let tmp7;
      if (type !== constants.PENDING_OUTGOING) {
        const obj2 = { userId: user.id, guildId, textStyle: tmp.activityText, animate };
        tmp7 = closure_16(ActivityStatusDefault, obj2);
      }
      return tmp7;
    }
  }
  if (isGameRelationship) {
    let tmp14Result;
    if (null == stateFromStores) {
      const obj3 = { style: tmp.gameIcon };
      tmp14Result = closure_16(View, obj3);
    } else {
      const obj4 = { style: tmp.gameContainer, children: items1 };
      const obj5 = { style: tmp.gameIcon, resizeMode: "contain", source: obj6, disableColor: true };
      const Icon = tmp2(1188).Icon;
      let str = stateFromStores.getIconURL(16);
      const tmp14 = closure_17;
      const tmp15 = View;
      if (str == null) {
        str = "";
      }
      obj6 = { uri: str };
      items1 = [closure_16(Icon, obj5, stateFromStores.id), ];
      const obj7 = { lineClamp: 1, variant: "body-xs/medium", color: "text-subtle", children: stateFromStores.name };
      items1[1] = closure_16(Text_Text.Text, obj7);
      tmp14Result = tmp14(tmp15, obj4);
    }
    tmp9 = tmp14Result;
  } else {
    const obj8 = { lineClamp: 1, variant: "body-xs/medium", color: "text-muted", children: tmp2Result.getUserTag(user) };
    const Text = tmp2(5762).Text;
    tmp2Result = UserUtils;
    tmp9 = closure_16(Text, obj8);
  }
  tmp7 = tmp9;
}
const View = react_native.View;
const UserRowModes = UserRowConstants.UserRowModes;
({ AbortCodes: map1, RelationshipTypes: closure_14, StatusTypes: closure_15 } = Constants);
({ jsx: closure_16, jsxs: closure_17, Fragment: closure_18 } = Fragment);
obj = undefined;
if (PlatformUtils.isIOS()) {
  obj = { lineHeight: "fileFinishedImporting" };
}
let closure_20 = { CALL: "call", MESSAGE: "message", ACCEPT: "accept", DECLINE: "decline", CANCEL: "cancel", ACCEPT_SUGGESTION: "accept-suggestion", IGNORE_SUGGESTION: "ignore-suggestion", TOGGLE: "toggle" };
let createStyles = createStyles_mod;
let closure_21 = createStyles.createStyles({ avatar: { flexShrink: 0, flexGrow: 0 }, actions: { flexDirection: "row" }, action: { marginLeft: 12, alignSelf: "center" }, buttonWrapper: { marginLeft: 8 }, labelContainer: { flexDirection: "row", alignItems: "center" }, roleDot: { marginRight: 4, paddingTop: 0 }, usernameLabelContainer: { display: "flex", flexDirection: "row", alignItems: "center", gap: 4 }, usernameLabel: { display: "flex", flexShrink: 1 } });
createStyles = createStyles_mod;
let obj2 = { activityText: obj3, gameContainer: obj4, gameIcon: { width: 14, height: 14 } };
obj3 = { color: nativeDefault.colors.TEXT_SUBTLE };
createStyles = createStyles.createStyles;
obj4 = { flexDirection: "row", gap: 4, cornerRadius: nativeDefault.radii.xs };
let closure_22 = createStyles(obj2);
const Friends_v2 = "Friends_v2";
const memoResult = react.memo(function UserRow(type) {
  let accessibilityActions;
  let applicationId;
  let items15;
  let items17;
  let items18;
  let onAccessibilityAction;
  let premiumSince;
  let roleColors;
  let stateFromStores;
  let tmp32;
  let tmp6Result6;
  let trailing;
  let usernameColor;
  type = type.type;
  const user = type.user;
  let NONE = type.mode;
  if (NONE === undefined) {
    let tmp = trailing;
    NONE = trailing.NONE;
  }
  let flag = type.selected;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = type.disabled;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let flag3 = type.isOwner;
  if (flag3 === undefined) {
    flag3 = false;
  }
  const onPress = type.onPress;
  const onLongPress = type.onLongPress;
  const handleMessage = type.handleMessage;
  ({ nickname: stateFromStores, usernameColor } = type);
  ({ roleColors, premiumSince } = type);
  const guildId = type.guildId;
  trailing = type.trailing;
  const subLabel = type.subLabel;
  const label = type.label;
  ({ accessibilityActions, onAccessibilityAction, applicationId } = type);
  let flag4 = type.isGameRelationship;
  if (flag4 === undefined) {
    flag4 = false;
  }
  let flag5 = type.isNameplatedRow;
  if (flag5 === undefined) {
    flag5 = false;
  }
  let flag6 = type.canShowDisplayNameStyles;
  if (flag6 === undefined) {
    flag6 = false;
  }
  let flag7 = type.canShowDisplayNameStylesFont;
  if (flag7 === undefined) {
    flag7 = false;
  }
  const merged = Object.assign(type, Object.assign({ type: 0, user: 0, mode: 0, selected: 0, disabled: 0, isOwner: 0, onPress: 0, onLongPress: 0, handleMessage: 0, nickname: 0, usernameColor: 0, roleColors: 0, premiumSince: 0, guildId: 0, trailing: 0, subLabel: 0, label: 0, accessibilityActions: 0, onAccessibilityAction: 0, applicationId: 0, isGameRelationship: 0, isNameplatedRow: 0, canShowDisplayNameStyles: 0, canShowDisplayNameStylesFont: 0 }));
  let isMobileOnline;
  let tmp3 = isMobileOnline();
  let closure_17 = tmp3;
  let tmp4 = user;
  let tmp5 = NONE;
  const analyticsLocations = user(NONE[29])().analyticsLocations;
  let tmp6 = type;
  obj = type(NONE[24]);
  let items = [onLongPress];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => ({ useReducedMotion: onLongPress.useReducedMotion, roleStyle: onLongPress.roleStyle }));
  const useReducedMotion = stateFromStoresObject.useReducedMotion;
  const roleStyle = stateFromStoresObject.roleStyle;
  let obj2 = type(NONE[24]);
  let items1 = [premiumSince];
  const stateFromStoresObject1 = obj2.useStateFromStoresObject(items1, () => {
    obj = { isMobileOnline: PresenceStore.isMobileOnline(user.id), isVROnline: PresenceStore.isVROnline(user.id), status: PresenceStore.getStatus(user.id) };
    return obj;
  });
  isMobileOnline = stateFromStoresObject1.isMobileOnline;
  const isVROnline = stateFromStoresObject1.isVROnline;
  const status = stateFromStoresObject1.status;
  let obj3 = type(NONE[24]);
  let items2 = [guildId];
  stateFromStores = obj3.useStateFromStores(items2, () => {
    let tmp = stateFromStores;
    if (stateFromStores == null) {
      let nickname = null;
      if (null == guildId) {
        nickname = RelationshipStore.getNickname(user.id);
      }
      tmp = nickname;
    }
    return tmp;
  });
  let obj4 = type(NONE[24]);
  const items3 = [stateFromStores];
  const stateFromStores1 = obj4.useStateFromStores(items3, () => FriendSuggestionStore.getSuggestion(user.id));
  let obj5 = type(NONE[30]);
  const avatarDecoration = obj5.useAvatarDecoration(user, guildId);
  let obj6 = flag3;
  const items4 = [user, onPress];
  const callback = flag3.useCallback(() => {
    if (onPress != null) {
      tmp(user);
    }
  }, items4);
  let closure_26 = flag3.useRef(user);
  const items5 = [user];
  const effect = flag3.useEffect(() => {
    closure_26.current = user;
  }, items5);
  const items6 = [NONE, type, user, handleMessage, applicationId, tmp3];
  const memo = flag3.useMemo(() => {
    let Button;
    let JFJ8Cg;
    let JFJ8Cg2;
    let Q75ddl;
    let Q75ddl2;
    let formatToPlainString;
    let formatToPlainString10;
    let formatToPlainString2;
    let formatToPlainString3;
    let formatToPlainString4;
    let formatToPlainString5;
    let formatToPlainString6;
    let formatToPlainString7;
    let formatToPlainString8;
    let formatToPlainString9;
    let intl;
    let intl2;
    let intl3;
    let items1;
    let items2;
    let obj10;
    let obj12;
    let obj13;
    let obj15;
    let obj16;
    let obj18;
    let obj19;
    let obj20;
    let obj22;
    let obj24;
    let obj25;
    let obj26;
    let obj28;
    let obj30;
    let obj31;
    let obj33;
    let obj35;
    let obj37;
    let obj38;
    let obj4;
    let obj40;
    let obj6;
    let obj8;
    let prop;
    let prop1;
    let tmp19;
    let truncateText;
    let v6p0yBo;
    let v6p0yBo1;
    let zFfSFQ;
    let zFfSFQ2;
    const items = [];
    if (NONE !== UserRowModes.ACTIONS) {
      let obj2 = { accessibilityActions: items, actions: "isArray" };
      return obj2;
    } else {
      let tmp9;
      if (label.PENDING_INCOMING === type) {
        let obj3 = { name: roleStyle.DECLINE, label: formatToPlainString3(prop, obj4) };
        const push3 = items.push;
        const intl6 = intl14.intl;
        formatToPlainString3 = intl6.formatToPlainString;
        obj4 = { name: obj15.getName(user) };
        prop = intl14.t["C9Xe6+"];
        obj15 = UserUtilsDefault;
        let obj5 = { name: roleStyle.ACCEPT, label: formatToPlainString4(v6p0yBo, obj6) };
        const intl7 = intl14.intl;
        formatToPlainString4 = intl7.formatToPlainString;
        obj6 = { name: obj18.getName(user) };
        v6p0yBo = intl14.t["6p0yBo"];
        obj18 = UserUtilsDefault;
        push3(obj3, obj5);
        const obj7 = { style: closure_17.actions, children: items1 };
        const obj9 = {
          styles: closure_17.action,
          IconComponent: XLargeIcon.XLargeIcon,
          type: "neutral",
          onPress() {
                const current = closure_1_26.current;
                if (null != applicationId) {
                  const obj2 = { userId: current.id, applicationId: tmp };
                  const obj4 = user(NONE[21]);
                  const result = obj4.cancelGameFriendRequest(obj2);
                  const obj6 = type(NONE[19]);
                  const result1 = obj6.presentGameFriendRequestIgnoredToast();
                } else {
                  const obj5 = { location: status };
                  obj = user(NONE[22]);
                  obj.cancelFriendRequest(current.id, obj5);
                  const obj3 = type(NONE[19]);
                  const result2 = obj3.presentFriendRequestIgnoredToast();
                }
              },
          accessibilityLabel: formatToPlainString5(prop1, obj10)
        };
        const tmp32 = ActionButtonDefault;
        const intl8 = intl14.intl;
        formatToPlainString5 = intl8.formatToPlainString;
        obj10 = { name: obj22.getName(user) };
        prop1 = intl14.t["C9Xe6+"];
        obj22 = UserUtilsDefault;
        items1 = [authStore3(tmp32, obj9), ];
        const obj11 = {
          styles: closure_17.action,
          IconComponent: CheckmarkLargeIcon.CheckmarkLargeIcon,
          type: "positive",
          onPress() {
                let closure_0 = applicationId;
                const current = closure_1_26.current;
                obj = user(NONE[20]);
                let obj2 = {
                  userId: current.id,
                  applicationId,
                  location: status,
                  onSuccess() {
                    if (null != closure_0) {
                      const obj2 = closure_2_0(closure_2_2[19]);
                      const result = obj2.presentGameFriendRequestAcceptedToast();
                    } else {
                      obj = closure_2_0(closure_2_2[19]);
                      const result1 = obj.presentFriendRequestAcceptedToast();
                    }
                  }
                };
                let result = obj.maybeConfirmFriendRequestAccept(obj2);
              },
          accessibilityLabel: formatToPlainString6(v6p0yBo1, obj13)
        };
        const tmp34 = ActionButtonDefault;
        const intl9 = intl14.intl;
        formatToPlainString6 = intl9.formatToPlainString;
        obj13 = { name: obj25.getName(user) };
        v6p0yBo1 = intl14.t["6p0yBo"];
        obj25 = UserUtilsDefault;
        items1[1] = authStore3(tmp34, obj11);
        tmp9 = authStore4(View, obj7);
      } else if (label.PENDING_OUTGOING === type) {
        const push2 = items.push;
        const obj14 = { name: roleStyle.CANCEL, label: formatToPlainString(JFJ8Cg, obj16) };
        const intl4 = intl14.intl;
        formatToPlainString = intl4.formatToPlainString;
        obj16 = { name: obj8.getName(user) };
        JFJ8Cg = intl14.t.JFJ8Cg;
        obj8 = UserUtilsDefault;
        push2(obj14);
        const obj17 = { style: closure_17.actions, children: authStore3(tmp19, obj19) };
        obj19 = {
          styles: closure_17.action,
          IconComponent: XLargeIcon.XLargeIcon,
          type: "neutral",
          onPress() {
                const current = closure_1_26.current;
                if (null != applicationId) {
                  const obj2 = { userId: current.id, applicationId: tmp };
                  const obj4 = user(NONE[21]);
                  const result = obj4.cancelGameFriendRequest(obj2);
                  const obj6 = type(NONE[19]);
                  const result1 = obj6.presentGameFriendRequestIgnoredToast();
                } else {
                  const obj5 = { location: status };
                  obj = user(NONE[22]);
                  obj.cancelFriendRequest(current.id, obj5);
                  const obj3 = type(NONE[19]);
                  const result2 = obj3.presentFriendRequestIgnoredToast();
                }
              },
          accessibilityLabel: formatToPlainString2(JFJ8Cg2, obj20)
        };
        tmp19 = ActionButtonDefault;
        const intl5 = intl14.intl;
        formatToPlainString2 = intl5.formatToPlainString;
        obj20 = { name: obj12.getName(user) };
        JFJ8Cg2 = intl14.t.JFJ8Cg;
        obj12 = UserUtilsDefault;
        tmp9 = authStore3(View, obj17);
      } else if (label.SUGGESTION === type) {
        obj = { name: roleStyle.ACCEPT_SUGGESTION, label: intl.string(intl14.t["ed99+i"]) };
        const tmp = roleStyle;
        const push = items.push;
        intl = intl14.intl;
        const obj21 = { name: roleStyle.IGNORE_SUGGESTION, label: intl2.string(intl14.t["Tw3a/R"]) };
        intl2 = intl14.intl;
        push(obj, obj21);
        const obj23 = { style: closure_17.actions, children: authStore3(View, obj24) };
        obj24 = { style: closure_17.buttonWrapper, children: authStore3(Button, obj26) };
        obj26 = {
          variant: "secondary",
          size: "sm",
          text: truncateText(intl3.string(intl14.t.OYkgVk), 8),
          onPress() {
                let obj3;
                const current = closure_1_26.current;
                const obj2 = { userId: current.id, context: obj3, type: "IconComponent", fromFriendSuggestion: null };
                obj3 = { location: status };
                obj = user(NONE[22]);
                obj.addRelationship(obj2);
                const obj4 = type(NONE[19]);
                const result = obj4.presentAddedFriendToast();
              }
        };
        Button = components_Button_Button.Button;
        truncateText = utils_StringUtils.truncateText;
        intl3 = intl14.intl;
        tmp9 = authStore3(View, obj23);
      } else {
        const FRIEND = tmp37.FRIEND;
        const push4 = items.push;
        const obj27 = { name: roleStyle.CALL, label: formatToPlainString7(Q75ddl, obj28) };
        const intl10 = intl14.intl;
        formatToPlainString7 = intl10.formatToPlainString;
        obj28 = { name: obj30.getName(user) };
        Q75ddl = intl14.t.Q75ddl;
        obj30 = UserUtilsDefault;
        const obj29 = { name: roleStyle.MESSAGE, label: formatToPlainString8(zFfSFQ, obj31) };
        const intl11 = intl14.intl;
        formatToPlainString8 = intl11.formatToPlainString;
        obj31 = { name: obj33.getName(user) };
        zFfSFQ = intl14.t.zFfSFQ;
        obj33 = UserUtilsDefault;
        push4(obj27, obj29);
        const obj32 = { style: closure_17.actions, children: items2 };
        const obj34 = {
          styles: closure_17.action,
          IconComponent: PhoneCallIcon.PhoneCallIcon,
          type: "neutral",
          onPress() {
                return stateFromStores1(closure_1_26.current);
              },
          accessibilityLabel: formatToPlainString9(Q75ddl2, obj35)
        };
        const tmp48 = ActionButtonDefault;
        const intl12 = intl14.intl;
        formatToPlainString9 = intl12.formatToPlainString;
        obj35 = { name: obj37.getName(user) };
        Q75ddl2 = intl14.t.Q75ddl;
        obj37 = UserUtilsDefault;
        items2 = [authStore3(tmp48, obj34), ];
        const obj36 = {
          styles: closure_17.action,
          IconComponent: ChatIcon.ChatIcon,
          type: "neutral",
          onPress() {
                let tmpResult;
                if (handleMessage != null) {
                  tmpResult = tmp(closure_1_26.current);
                }
                return tmpResult;
              },
          accessibilityLabel: formatToPlainString10(zFfSFQ2, obj38)
        };
        const tmp49 = ActionButtonDefault;
        const intl13 = intl14.intl;
        formatToPlainString10 = intl13.formatToPlainString;
        obj38 = { name: obj40.getName(user) };
        zFfSFQ2 = intl14.t.zFfSFQ;
        obj40 = UserUtilsDefault;
        items2[1] = authStore3(tmp49, obj36);
        tmp9 = authStore4(View, obj32);
      }
      return { accessibilityActions: items, actions: tmp9 };
    }
  }, items6);
  const actions = memo.actions;
  const items7 = [user, handleMessage, applicationId];
  const accessibilityActions2 = memo.accessibilityActions;
  const items8 = [onLongPress, user, analyticsLocations];
  const callback1 = flag3.useCallback((nativeEvent) => {
    let obj7;
    const actionName = nativeEvent.nativeEvent.actionName;
    if (roleStyle.CALL === actionName) {
      return handleCall(user);
    } else if (roleStyle.MESSAGE === actionName) {
      let tmp33Result;
      if (handleMessage != null) {
        tmp33Result = tmp33(user);
      }
      return tmp33Result;
    } else if (roleStyle.ACCEPT === actionName) {
      let closure_0 = applicationId;
      const obj3 = {
        userId: user.id,
        applicationId,
        location: Friends_v2,
        onSuccess() {
            if (null != closure_0) {
              const obj2 = closure_2_0(closure_2_2[19]);
              const result = obj2.presentGameFriendRequestAcceptedToast();
            } else {
              obj = closure_2_0(closure_2_2[19]);
              const result1 = obj.presentFriendRequestAcceptedToast();
            }
          }
      };
      const obj12 = PeopleUtilsDefault;
      const result = obj12.maybeConfirmFriendRequestAccept(obj3);
    } else {
      if (roleStyle.DECLINE !== actionName) {
        if (roleStyle.CANCEL !== actionName) {
          if (roleStyle.ACCEPT_SUGGESTION === actionName) {
            const obj4 = { userId: user.id, context: obj7, type: "IconComponent", fromFriendSuggestion: null };
            obj7 = { location: Friends_v2 };
            const obj2 = RelationshipActionCreatorsDefault;
            obj2.addRelationship(obj4);
            const obj5 = ToastUtils;
            const result1 = obj5.presentAddedFriendToast();
          } else if (roleStyle.IGNORE_SUGGESTION === actionName) {
            obj = FriendSuggestionActionCreatorsDefault;
            obj.ignore(user.id);
          }
        }
      }
      if (null != applicationId) {
        const obj10 = { userId: user.id, applicationId: tmp14 };
        const obj9 = GameRelationshipActionCreatorsDefault;
        const result2 = obj9.cancelGameFriendRequest(obj10);
        const obj11 = ToastUtils;
        const result3 = obj11.presentGameFriendRequestIgnoredToast();
      } else {
        const obj13 = { location: Friends_v2 };
        const obj6 = RelationshipActionCreatorsDefault;
        obj6.cancelFriendRequest(user.id, obj13);
        const obj8 = ToastUtils;
        const result4 = obj8.presentFriendRequestIgnoredToast();
      }
    }
  }, items7);
  const callback2 = flag3.useCallback(() => {
    let localUser;
    let sourceAnalyticsLocations;
    if (null == onLongPress) {
      const promise = asyncRequire(5813, dependencyMap.paths);
      promise.then((result) => {
        obj = { userId: localUser.id, localUser, sourceAnalyticsLocations };
        return result.default(obj);
      });
    } else {
      tmp(user);
    }
  }, items8);
  let obj7 = type(NONE[41]);
  const nameplate = obj7.useNameplate({ user, guildId });
  const items9 = [usernameColor, roleStyle];
  const memo1 = flag3.useMemo(() => {
    let tmp2;
    if (null != usernameColor) {
      if ("username" === roleStyle) {
        tmp2 = { color: tmp };
        obj = { color: tmp };
      }
    }
    return tmp2;
  }, items9);
  const items10 = [tmp3.avatar, user, guildId, status, isMobileOnline, isVROnline, avatarDecoration];
  const items11 = [label, type, , , ];
  let name;
  const memo2 = flag3.useMemo(() => {
    let tmp4;
    obj = { style: closure_17.avatar, user, guildId, status: tmp4, isMobileOnline, isVROnline, size: native.AvatarSizes.REFRESH_MEDIUM_32, avatarDecoration, autoStatusCutout: true };
    tmp4 = null;
    const Avatar = native.Avatar;
    const tmp = authStore3;
    if (applicationId.OFFLINE !== status) {
      tmp4 = status;
    }
    return tmp(Avatar, obj);
  }, items10);
  const useMemo = flag3.useMemo;
  if (stateFromStores1 != null) {
    name = stateFromStores1.name;
  }
  items11[2] = name;
  items11[3] = stateFromStores;
  items11[4] = user;
  const memo3 = useMemo(() => {
    let tmp = label;
    if (undefined === label) {
      let name;
      if (type === label.SUGGESTION) {
        let name1;
        if (stateFromStores1 != null) {
          name1 = tmp4.name;
        }
        if (null != name1) {
          name = tmp4.name;
        }
        tmp = name;
      }
      name = stateFromStores;
      if (stateFromStores == null) {
        obj = UserUtilsDefault;
        name = obj.getName(user);
      }
    }
    return tmp;
  }, items11);
  const items12 = [label, flag3, premiumSince];
  const items13 = [subLabel, user, type, useReducedMotion, flag4, guildId, applicationId];
  const memo4 = obj6.useMemo(() => {
    if (undefined === label) {
      let tmp5 = null;
      const tmp = authStore4;
      const tmp2 = closure_18;
      if (flag3) {
        obj = { size: "xs", color: nativeDefault.colors.TEXT_FEEDBACK_WARNING };
        const CrownIcon = CrownIcon2.CrownIcon;
        tmp5 = authStore3(CrownIcon, obj);
      }
      const items = [tmp5, ];
      let tmp11 = null;
      if (null != premiumSince) {
        const obj2 = { size: "xs", color: nativeDefault.unsafe_rawColors.GUILD_BOOSTING_PINK };
        const BoostGemIcon = BoostGemIcon2.BoostGemIcon;
        tmp11 = authStore3(BoostGemIcon, obj2);
      }
      const obj3 = { children: items };
      items[1] = tmp11;
      return tmp(tmp2, obj3);
    }
  }, items12);
  const items14 = [trailing, flag2, NONE, actions];
  const memo5 = obj6.useMemo(() => {
    let tmp = subLabel;
    if (undefined === subLabel) {
      obj = { user, type, animate: !useReducedMotion, isGameRelationship: flag4, guildId, applicationId };
      tmp = authStore3(UserRowSubLabel, obj);
    }
    return tmp;
  }, items13);
  const memo6 = obj6.useMemo(() => {
    let tmp = trailing;
    if (null == trailing) {
      let tmp3 = null;
      if (!flag2) {
        let tmp6;
        if (NONE === UserRowModes.ACTIONS) {
          tmp6 = actions;
        }
        tmp3 = tmp6;
      }
      tmp = tmp3;
    }
    return tmp;
  }, items14);
  let tmp25 = tmp4(tmp5[44])(guildId, user.id);
  const tmp6Result = tmp6(tmp5[45]);
  const processColorStringsArray = tmp6Result.useProcessColorStringsArray(roleColors);
  if (tmp25) {
    tmp25 = "username" === roleStyle;
  }
  if (tmp25) {
    tmp25 = processColorStringsArray.length > 1;
  }
  let obj8 = { userId: user.id, guildId };
  const tmp26 = tmp4(tmp5[46])(obj8);
  const tmp6Result4 = tmp6(tmp5[47]);
  const displayNameStylesFont = tmp6Result4.useDisplayNameStylesFont({ displayNameStyles: tmp26 });
  const tmp6Result5 = tmp6(tmp5[27]);
  const humanizeStatusResult = tmp6Result5.humanizeStatus(status, { isMobile: isMobileOnline, isVR: isVROnline });
  let formatToPlainStringResult;
  if (typeof memo3 === "string") {
    if (null != humanizeStatusResult) {
      let intl = tmp6(tmp5[31]).intl;
      let obj9 = { label: memo3, status: humanizeStatusResult };
      formatToPlainStringResult = intl.formatToPlainString(tmp6(tmp5[31]).t["/6mw10"], obj9);
    }
  }
  let obj10 = { lineClamp: 1, variant: "body-md/semibold" };
  let obj11 = { style: tmp3.usernameLabelContainer, children: null };
  if (flag6) {
    if (null != tmp26) {
      let tmp32Result6;
      let tmp32Result;
      let tmp32Result5;
      if (null == guildId) {
        let obj12 = { userId: user.id, userName: memo3, style: items15, defaultColor: "mobile-text-heading-primary", accessibilityLabel: formatToPlainStringResult };
        items15 = [tmp3.usernameLabel, memo1];
        const tmp4Result = tmp4(tmp5[48]);
        const merged1 = Object.assign(obj10);
        tmp32Result6 = flag4(tmp4Result, obj12);
        tmp32 = flag4;
      }
      const items16 = [tmp32Result6, memo4, , ];
      if (user.bot) {
        let obj13 = { verified: user.isVerifiedBot(), type: tmp6Result6.getBotTagTypeFromUser(user) };
        const tmp4Result2 = tmp4(tmp5[49]);
        tmp6Result6 = tmp6(tmp5[50]);
        tmp32Result = tmp32(tmp4Result2, obj13);
      } else {
        let obj14 = { userId: user.id };
        tmp32Result = tmp32(tmp4(tmp5[51]), obj14);
      }
      items16[2] = tmp32Result;
      let tmp32Result4 = null != guildId;
      if (tmp32Result4) {
        let obj15 = { guildId, userId: user.id };
        tmp32Result4 = tmp32(tmp4(tmp5[52]), obj15);
      }
      items16[3] = tmp32Result4;
      obj11.children = items16;
      const tmp30Result = closure_17(onPress, obj11);
      let tmp45 = "dot" !== roleStyle;
      if (!tmp45) {
        tmp45 = null == usernameColor && null == roleColors;
        const tmp46 = null == usernameColor && null == roleColors;
      }
      let tmp30Result2 = tmp30Result;
      if (!tmp45) {
        let obj16 = { style: tmp3.labelContainer, children: items17 };
        const RoleDot = tmp6(tmp5[25]).RoleDot;
        if (usernameColor == null) {
          usernameColor = null;
        }
        let obj17 = { color: usernameColor, colors: roleColors, containerStyles: tmp3.roleDot };
        if (roleColors == null) {
          roleColors = null;
        }
        items17 = [tmp32(RoleDot, obj17), tmp30Result];
        tmp30Result2 = tmp30(tmp31, obj16);
      }
      let obj18 = { disabled: flag2, icon: memo2, onPress: callback, onLongPress: callback2, accessibilityActions, onAccessibilityAction, label: tmp30Result2, subLabel: memo5, height: "100%" };
      let tmp48 = obj18;
      let tmp49 = merged;
      const merged2 = Object.assign(merged);
      if (accessibilityActions == null) {
        accessibilityActions = accessibilityActions2;
      }
      if (onAccessibilityAction == null) {
        onAccessibilityAction = callback1;
      }
      if (NONE === trailing.TOGGLE) {
        let obj19 = { checked: flag };
        const TableCheckboxRow = tmp6(tmp5[53]).TableCheckboxRow;
        const merged3 = Object.assign(obj18);
        tmp32Result5 = tmp32(TableCheckboxRow, obj19);
      } else {
        if (null != nameplate) {
          if (flag5) {
            let obj20 = { trailing: memo6, nameplate };
            const UserNameplateRow = tmp6(tmp5[54]).UserNameplateRow;
            const merged4 = Object.assign(obj18);
            tmp32Result5 = tmp32(UserNameplateRow, obj20);
          }
        }
        let obj21 = { trailing: memo6 };
        const TableRow = tmp6(tmp5[55]).TableRow;
        const merged5 = Object.assign(obj18);
        tmp32Result5 = tmp32(TableRow, obj21);
      }
      return tmp32Result5;
    }
  }
  tmp32 = flag4;
  let tmp33;
  const Text = tmp6(tmp5[26]).Text;
  if (tmp25) {
    tmp33 = processColorStringsArray;
  }
  let obj22 = { gradientColors: tmp33, color: "mobile-text-heading-primary", style: items18, accessibilityLabel: formatToPlainStringResult, children: memo3 };
  items18 = [tmp3.usernameLabel, null != guildId && useReducedMotion, memo1, ];
  if (flag7) {
    flag7 = null != displayNameStylesFont;
  }
  if (flag7) {
    let obj23 = { fontFamily: displayNameStylesFont };
    flag7 = obj23;
  }
  items18[3] = flag7;
  const merged6 = Object.assign(obj10);
  tmp32Result6 = tmp32(Text, obj22);
});
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/shared_components/user_list/UserRow.tsx");

export default memoResult;
