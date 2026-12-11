// Module ID: 15954
// Function ID: 15955
// Name: UserProfileContactButtons
// Dependencies: [5, 19, 17, 5184, 1071, 21, 5242, 575, 5776, 7666, 8899, 15844, 504, 5297, 15955, 5961, 1113, 13639, 8015, 12226, 5671, 5809, 8012, 5952, 15957, 8100, 6795, 9110, 14718, 2]
// Exports: default

// Module 15954 (UserProfileContactButtons)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import components_Button_Button from "components/Button/Button" /* 5776 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import RelationshipActionCreatorsDefault from "RelationshipActionCreators" /* 8015 */;
import navigateToLastChannelDefault from "navigateToLastChannel" /* 12226 */;
import UserProfileAlertUtils from "UserProfileAlertUtils" /* 13639 */;
import ConfirmStartCall from "ConfirmStartCall" /* 14718 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import RelationshipStore from "RelationshipStore" /* 5184 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let c4, c5, closure_2, dependencyMap;

let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
function FlatFriendButton(label) {
  let CONTROL_SECONDARY_TEXT_DEFAULT;
  let hasCustomProfileTheme;
  let icon;
  let isPending;
  let str;
  label = label.label;
  ({ icon, hasCustomProfileTheme, isPending } = label);
  const merged = Object.assign(label, Object.assign({ icon: 0, label: 0, hasCustomProfileTheme: 0, isPending: 0 }));
  if (false === isPending) {
    str = "primary";
  } else {
    str = "secondary";
  }
  if ("primary" === str) {
    CONTROL_SECONDARY_TEXT_DEFAULT = nativeDefault.colors.WHITE;
  } else {
    CONTROL_SECONDARY_TEXT_DEFAULT = nativeDefault.colors.CONTROL_SECONDARY_TEXT_DEFAULT;
  }
  const obj = { text: label, icon: metroImportDefault(icon, { color: CONTROL_SECONDARY_TEXT_DEFAULT, size: "xs" }), accessibilityLabel: label, variant: str, size: "md", grow: true };
  const Button = components_Button_Button.Button;
  const merged1 = Object.assign(merged);
  return metroImportDefault(Button, obj);
}
function FriendRequestButton(user) {
  let ButtonComponent;
  let context;
  let hasCustomProfileTheme;
  user = user.user;
  let _location = user.location;
  let trackUserProfileAction;
  dependencyMap = undefined;
  let stateFromStores;
  let userDisplayName;
  ({ hasCustomProfileTheme, ButtonComponent } = user);
  const tmp = trackUserProfileAction;
  const newestAnalyticsLocation = trackUserProfileAction(7666)().newestAnalyticsLocation;
  let obj = user(8899);
  trackUserProfileAction = obj.useUserProfileAnalyticsContext().trackUserProfileAction;
  if (_location == null) {
    _location = newestAnalyticsLocation;
  }
  dependencyMap = { location: _location };
  const tmp3Result = user(15844);
  const gameFriendsForUser = tmp3Result.useGameFriendsForUser(user.id);
  const items = [RelationshipStore];
  const tmp3Result2 = user(504);
  stateFromStores = tmp3Result2.useStateFromStores(items, () => RelationshipStore.getRelationshipType(user.id));
  const tmpResult = tmp(5297);
  userDisplayName = tmpResult.useName(user);
  if (stateFromStores !== RelationshipTypes.FRIEND) {
    if (stateFromStores !== RelationshipTypes.BLOCKED) {
      if (gameFriendsForUser.length > 0) {
        return null;
      } else if (stateFromStores === RelationshipTypes.PENDING_INCOMING) {
        return null;
      } else {
        let UserPlusIcon;
        let stringResult;
        let string2Result;
        if (stateFromStores === RelationshipTypes.PENDING_OUTGOING) {
          UserPlusIcon = tmp3(15955).UserClockIcon;
        } else {
          UserPlusIcon = tmp3(5961).UserPlusIcon;
        }
        const intl = tmp3(1113).intl;
        const string = intl.string;
        const t = tmp3(1113).t;
        if (stateFromStores === RelationshipTypes.PENDING_OUTGOING) {
          stringResult = string(t["fMm5q/"]);
        } else {
          stringResult = string(t["7815ae"]);
        }
        const intl2 = tmp3(1113).intl;
        const string2 = intl2.string;
        const t2 = tmp3(1113).t;
        if (stateFromStores === RelationshipTypes.PENDING_OUTGOING) {
          string2Result = string2(t2.H0Ql7N);
        } else {
          string2Result = string2(t2.gc9aSx);
        }
        let obj2 = {
          icon: UserPlusIcon,
          label: stringResult,
          accessibilityHint: string2Result,
          onPress() {
                  let id;
                  if (stateFromStores === RelationshipTypes.PENDING_OUTGOING) {
                    const obj2 = {
                      userDisplayName,
                      onConfirm() {
                          closure_1_1({ action: "CANCEL_FRIEND_REQUEST" });
                          const obj = trackUserProfileAction(closure_2[18]);
                          obj.cancelFriendRequest(id.id, closure_1_2);
                        }
                    };
                    const obj3 = UserProfileAlertUtils;
                    const result = obj3.confirmCancelFriendRequest(obj2);
                  } else {
                    trackUserProfileAction({ action: "SEND_FRIEND_REQUEST" });
                    let obj = RelationshipActionCreatorsDefault;
                    const obj4 = { userId: user.id, context };
                    obj.addRelationship(obj4);
                  }
                },
          hasCustomProfileTheme,
          isPending: tmp9
        };
        return closure_7(ButtonComponent, obj2);
      }
    }
  }
  return null;
}
const View = react_native.View;
const RelationshipTypes = Constants.RelationshipTypes;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let createStyles = createStyles_mod;
let obj = { threeButtonLayout: obj2, flexGrow: { flex: 1 }, iconButtonGroup: obj3 };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", gap: nativeDefault.space.PX_12 };
let closure_9 = createStyles(obj);
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileContactButtons.tsx");

export default function UserProfileContactButtons(user) {
  let Button;
  let Button2;
  let accessibilityHint;
  let disableCalls;
  let disableMessage;
  let fn2;
  let formatToPlainString;
  let formatToPlainString2;
  let hasCustomProfileTheme;
  let inCall;
  let intl;
  let intl2;
  let intl4;
  let intl5;
  let intl7;
  let intl9;
  let items1;
  let items2;
  let items3;
  let items4;
  let items5;
  let obj10;
  let obj12;
  let obj16;
  let obj17;
  let obj19;
  let obj6;
  let obj9;
  let stringResult;
  let style;
  let text;
  let tmp5Result;
  let tmp5Result2;
  let zFfSFQ;
  let zFfSFQ2;
  user = user.user;
  ({ disableMessage, navigationReplace: importDefault, disableCalls, hasCustomProfileTheme, style } = user);
  let trackUserProfileAction;
  let onPress;
  function closeUserProfile() {
    require("navigateToLastChannel")();
    obj = require("ActionSheetActionCreators");
    obj.hideAllActionSheets();
    const obj2 = require("ModalActionCreators");
    obj2.popAll();
  }
  let obj = function _handleMessage() {
    let navigationReplace;
    obj = _asyncToGenerator(async (arg0, value) => {
      let closure_0;
      let closure_1;
      let obj6;
      if (c5 === 2) {
        c5 = 3;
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
        let c3;
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              id = tmp4;
              trackUserProfileAction({ action: "SEND_MESSAGE" });
              closeUserProfile();
              c3 = 1;
              const obj5 = { recipientIds: id.id, navigationReplace };
              c4 = 2;
              c5 = 1;
              const obj7 = { value: obj6.openPrivateChannel(obj5), done: false };
              obj6 = tmp(closure_2[22]);
              return obj7;
            }
          } else {
            if (1 === c4) {
              c3 = 0;
              id = closure_2;
              const obj2 = id(closure_2[23]);
              const result = obj2.presentPrivateChannelOpenFailed(id);
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              c3 = 0;
            }
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp13) {
          closure_2 = tmp13;
          if (0 === c3) {
            c5 = 3;
            throw tmp13;
          } else {
            c4 = 1;
          }
        }
      }
    });
    return obj(...arguments);
  };
  const tmp = user;
  const _location = user.location;
  obj = user(trackUserProfileAction[10]);
  trackUserProfileAction = obj.useUserProfileAnalyticsContext().trackUserProfileAction;
  const tmp3 = closure_9();
  let obj2 = user(trackUserProfileAction[12]);
  const items = [onPress];
  const stateFromStores = obj2.useStateFromStores(items, () => RelationshipStore.getRelationshipType(user.id));
  let obj3 = user(trackUserProfileAction[11]);
  const gameFriendsForUser = obj3.useGameFriendsForUser(user.id);
  const tmp6 = require("usePrivateChannelCall")(user.id, false, () => {
    trackUserProfileAction({ action: "VOICE_CALL" });
    navigateToLastChannelDefault();
    obj = ActionSheetActionCreatorsDefault;
    obj.hideAllActionSheets();
    const obj2 = ModalActionCreatorsDefault;
    obj2.popAll();
  });
  onPress = tmp6.handlePress;
  ({ text, inCall, accessibilityHint } = tmp6);
  let str = "secondary";
  if (hasCustomProfileTheme) {
    str = "primary";
  }
  const colors = tmp5(tmp2[7]).colors;
  const tmp7 = hasCustomProfileTheme ? colors.WHITE : colors.CONTROL_SECONDARY_TEXT_DEFAULT;
  function handleMessage() {
    return obj(...arguments);
  }
  if (stateFromStores !== RelationshipTypes.FRIEND) {
    if (stateFromStores !== RelationshipTypes.BLOCKED) {
      if (stateFromStores !== RelationshipTypes.PENDING_INCOMING) {
        let tmp9Result;
        if (0 === gameFriendsForUser.length) {
          let obj4 = { style: items1, children: items2 };
          items1 = [tmp3.threeButtonLayout, style];
          let obj5 = { style: tmp3.flexGrow, children: closure_7(FriendRequestButton, obj6) };
          obj6 = { user, location: _location, hasCustomProfileTheme, ButtonComponent: FlatFriendButton };
          items2 = [closure_7(obj, obj5), ];
          let obj7 = { style: tmp3.iconButtonGroup, children: items3 };
          const obj8 = { icon: closure_7(tmp(trackUserProfileAction[26]).ChatIcon, obj9), accessibilityLabel: intl7.string(tmp(trackUserProfileAction[16]).t.zROXEV), accessibilityHint: formatToPlainString2(zFfSFQ2, obj10), variant: str, size: "md", onPress: handleMessage, disabled: disableMessage };
          const IconButton = tmp(tmp2[25]).IconButton;
          obj9 = { color: tmp7, size: "xs" };
          intl7 = tmp(tmp2[16]).intl;
          const intl8 = tmp(tmp2[16]).intl;
          formatToPlainString2 = intl8.formatToPlainString;
          obj10 = { name: tmp5Result.getName(user) };
          zFfSFQ2 = tmp(tmp2[16]).t.zFfSFQ;
          tmp5Result = require("UserUtils");
          items3 = [closure_7(IconButton, obj8), ];
          const obj11 = { icon: closure_7(tmp(trackUserProfileAction[27]).PhoneCallIcon, obj12), accessibilityLabel: intl9.string(tmp(trackUserProfileAction[16]).t.JJogjm), accessibilityHint, variant: str, size: "md", onPress, disabled: disableCalls };
          const IconButton2 = tmp(tmp2[25]).IconButton;
          obj12 = { color: tmp7, size: "xs" };
          intl9 = tmp(tmp2[16]).intl;
          const tmp16 = closure_7;
          if (accessibilityHint == null) {
            const intl10 = tmp(tmp2[16]).intl;
            accessibilityHint = intl10.string(tmp(tmp2[16]).t.focH1t);
          }
          if (!inCall) {
            onPress = () => {
              obj = ConfirmStartCall;
              return obj.confirmStartCall(fn);
            };
          }
          if (!disableCalls) {
            disableCalls = null == text;
          }
          items3[1] = tmp16(IconButton2, obj11);
          items2[1] = closure_8(obj, obj7);
          tmp9Result = tmp14(tmp15, obj4, "three-button-group");
        }
        return tmp9Result;
      }
    }
  }
  const obj13 = { style: items4, children: items5 };
  items4 = [{ flexDirection: "row", gap: tmp5(tmp2[7]).space.PX_12 }, style];
  const obj15 = { style: { flex: 1 }, children: closure_7(Button, obj16) };
  obj16 = { text: intl.string(tmp(trackUserProfileAction[16]).t.zROXEV), icon: closure_7(tmp(trackUserProfileAction[26]).ChatIcon, { color: tmp7, size: "xs" }), accessibilityLabel: intl2.string(tmp(trackUserProfileAction[16]).t.zROXEV), accessibilityHint: formatToPlainString(zFfSFQ, obj17), variant: str, size: "md", grow: true, onPress: handleMessage, disabled: disableMessage };
  ({ flexDirection: "row", gap: require("native").space.PX_12 });
  Button = tmp(tmp2[8]).Button;
  intl = tmp(tmp2[16]).intl;
  intl2 = tmp(tmp2[16]).intl;
  const intl3 = tmp(tmp2[16]).intl;
  formatToPlainString = intl3.formatToPlainString;
  obj17 = { name: tmp5Result2.getName(user) };
  zFfSFQ = tmp(tmp2[16]).t.zFfSFQ;
  tmp5Result2 = require("UserUtils");
  items5 = [closure_7(obj, obj15), ];
  const obj18 = { style: { flex: 1 }, children: closure_7(Button2, obj19) };
  obj19 = { text: intl4.string(tmp(trackUserProfileAction[16]).t.JJogjm), icon: closure_7(tmp(trackUserProfileAction[27]).PhoneCallIcon, { color: tmp7, size: "xs" }), accessibilityLabel: intl5.string(tmp(trackUserProfileAction[16]).t.JJogjm), accessibilityHint: stringResult, variant: str, size: "md", grow: true, onPress: fn2, disabled: disableCalls || null == text };
  Button2 = tmp(tmp2[8]).Button;
  intl4 = tmp(tmp2[16]).intl;
  intl5 = tmp(tmp2[16]).intl;
  stringResult = accessibilityHint;
  const tmp9 = closure_8;
  if (accessibilityHint == null) {
    const intl6 = tmp(tmp2[16]).intl;
    stringResult = intl6.string(tmp(tmp2[16]).t.focH1t);
  }
  fn2 = onPress;
  if (!inCall) {
    fn2 = () => {
      obj = ConfirmStartCall;
      return obj.confirmStartCall(fn);
    };
  }
  items5[1] = closure_7(obj, obj18);
  tmp9Result = tmp9(tmp10, obj13, "two-button-group");
};
