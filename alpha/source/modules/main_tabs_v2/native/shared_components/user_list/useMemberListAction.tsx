// Module ID: 12299
// Function ID: 12300
// Name: useMemberListAction
// Dependencies: [32, 19, 17, 11670, 5162, 5242, 5252, 1390, 10698, 1071, 11667, 21, 5310, 563, 12300, 12301, 9284, 12303, 12308, 7490, 12309, 12320, 12321, 1114, 10977, 10976, 5341, 5146, 12323, 12330, 10829, 12331, 2025, 10807, 5830, 8327, 12335, 12337, 2693, 2]
// Exports: default

// Module 12299 (useMemberListAction)
import react_native from "react-native" /* 17 */;
import UsersFastListConstants from "UsersFastListConstants" /* 10698 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11667 */;
import isGameOrganizationInviteRecipientDefault from "isGameOrganizationInviteRecipient" /* 12300 */;
import openGroupDMAddMembersDefault from "openGroupDMAddMembers" /* 12309 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 11670 */;
import ChannelStore from "ChannelStore" /* 5162 */;
import PermissionStore_mod from "PermissionStore" /* 5242 */;
import RelationshipStore from "RelationshipStore" /* 5252 */;
import UserStore from "UserStore" /* 1390 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

let closure_12;
let closure_14;
let closure_16;
let closure_17;
let map1;
let react = react_mod;
const View = react_native.View;
let PermissionStore = PermissionStore_mod;
const USERS_LIST_PADDING_BETWEEN_SECTIONS = UsersFastListConstants.USERS_LIST_PADDING_BETWEEN_SECTIONS;
({ Permissions: closure_12, AnalyticsSections: map1, InstantInviteSources: closure_14 } = Constants);
let closure_15 = GameOrganizationInviteConstants.GameOrganizationInviteSources;
({ jsx: closure_16, jsxs: closure_17 } = Fragment);
let closure_18 = { listActionRenderer: "fileFinishedImporting", listActionHeight: "AnalyticEvents" };
let closure_19 = [];
let obj = { wrapper: { paddingTop: USERS_LIST_PADDING_BETWEEN_SECTIONS } };
let closure_20 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/shared_components/user_list/useMemberListAction.tsx");

export default function useMemberListAction(channel) {
  let c4;
  let closure_1;
  let closure_8;
  channel = channel.channel;
  let flag = channel.disable;
  if (flag === undefined) {
    flag = false;
  }
  let stateFromStores;
  let recipientId;
  react = undefined;
  let c5;
  let configs;
  let invitableGameOrganizationsFullSubLabel;
  PermissionStore = undefined;
  let c9;
  let combined;
  let flag2;
  let flag3;
  let id;
  let closure_14;
  let first;
  let closure_16;
  let onLayout;
  let callback1;
  let tmp = closure_20();
  importDefault = tmp;
  let tmp2 = channel;
  const tmp3 = stateFromStores;
  let obj = channel(stateFromStores[13]);
  let items = [combined];
  const tmp4 = combined;
  stateFromStores = obj.useStateFromStores(items, () => {
    let isDMResult;
    if (channel != null) {
      isDMResult = obj.isDM();
    }
    let tmp2 = null;
    if (isDMResult) {
      const user = UserStore.getUser(obj.getRecipientId());
      let username;
      if (user != null) {
        username = user.username;
      }
      tmp2 = username;
    }
    return tmp2;
  });
  let isDMResult;
  if (channel != null) {
    isDMResult = channel.isDM();
  }
  recipientId = null;
  if (true === isDMResult) {
    recipientId = channel.getRecipientId();
  }
  const items1 = [tmp4, ];
  let obj3 = c9;
  items1[1] = c9;
  const tmp9 = importDefault;
  const tmp2Result = tmp2(tmp3[13]);
  const stateFromStores1 = tmp2Result.useStateFromStores(items1, () => {
    let tmp5Result = null != recipientId;
    if (tmp5Result) {
      const tmp5 = isGameOrganizationInviteRecipientDefault;
      const user = UserStore.getUser(tmp);
      const currentUser = UserStore.getCurrentUser();
      id = undefined;
      if (currentUser != null) {
        id = currentUser.id;
      }
      tmp5Result = tmp5(user, id, RelationshipStore);
    }
    return tmp5Result;
  });
  let arr3 = require("useCanInviteGuildIds")("dm_member_list");
  let obj4 = PermissionStore;
  let tmp10 = flag3;
  let canResult = PermissionStore.can(flag3.MANAGE_ROLES, channel);
  if (canResult) {
    const tmp2Result5 = tmp2(tmp3[16]);
    canResult = tmp2Result5.isPrivateGuildChannel(channel);
  }
  react = canResult;
  let tmp12 = null != channel && !flag;
  if (tmp12) {
    let tmp13 = canResult;
    if (!tmp13) {
      let isFriendResult;
      if (channel.isDM()) {
        isFriendResult = obj3.isFriend(channel.getRecipientId());
      } else {
        isFriendResult = channel.isMultiUserDM() || obj4.can(tmp10.CREATE_INSTANT_INVITE, channel);
      }
      tmp13 = isFriendResult;
    }
    tmp12 = tmp13;
  }
  c5 = tmp12;
  let tmp15 = !flag && stateFromStores1;
  if (tmp15) {
    tmp15 = arr3.length > 0;
  }
  const useInvitableGameOrganizationsFetch = tmp2(tmp3[17]).useInvitableGameOrganizationsFetch;
  tmp2(tmp3[17]);
  if (!tmp15) {
    arr3 = closure_19;
  }
  const data = useInvitableGameOrganizationsFetch(arr3).data;
  if (tmp15) {
    let length;
    if (data != null) {
      length = data.length;
    }
    tmp15 = 0 !== length;
  }
  configs = tmp15;
  const items2 = [configs];
  const tmp2Result7 = tmp2(tmp3[13]);
  const stateFromStores2 = tmp2Result7.useStateFromStores(items2, () => configs.getConfigs());
  const tmp2Result8 = tmp2(tmp3[18]);
  invitableGameOrganizationsFullSubLabel = tmp2Result8.getInvitableGameOrganizationsFullSubLabel(tmp9(tmp3[18])(data), stateFromStores2);
  PermissionStore = tmp20;
  let num3 = 0;
  if (tmp12) {
    num3 = 1;
  }
  let num4 = 0;
  if (tmp15) {
    num4 = 1;
  }
  const sum = num3 + num4;
  c9 = sum;
  combined = "" + sum + ":" + null != invitableGameOrganizationsFullSubLabel;
  flag2 = undefined;
  if (channel != null) {
    flag2 = channel.isDM();
  }
  if (flag2 == null) {
    flag2 = false;
  }
  flag3 = undefined;
  if (channel != null) {
    flag3 = channel.isMultiUserDM();
  }
  if (flag3 == null) {
    flag3 = false;
  }
  id = undefined;
  if (channel != null) {
    id = channel.id;
  }
  const tmp24 = tmp9(tmp3[19])();
  closure_14 = tmp24;
  const tmp25 = recipientId(react.useState(undefined), 2);
  first = tmp25[0];
  closure_16 = tmp25[1];
  const items3 = [combined];
  onLayout = react.useCallback((nativeEvent) => {
    const height = nativeEvent.nativeEvent.layout.height;
    let tmp = closure_16((arg0) => {
      let tmp = arg0;
      let layoutKey;
      if (arg0 != null) {
        layoutKey = tmp.layoutKey;
      }
      if (layoutKey !== combined) {
        tmp = { layoutKey: tmp3, height };
        const obj = { layoutKey: tmp3, height };
      }
      return tmp;
    });
  }, items3);
  const items4 = [id];
  callback1 = react.useCallback(() => {
    if (null != id) {
      openGroupDMAddMembersDefault(tmp, map1.MEMBER_LIST);
    }
  }, items4);
  const items5 = [sum, canResult, id, combined, callback1, flag2, flag3, invitableGameOrganizationsFullSubLabel, first, onLayout, recipientId, stateFromStores, tmp24, tmp20, tmp15, tmp12, tmp];
  return react.useMemo(() => {
    let Icon;
    let IconComponent;
    let Stack;
    let formatToPlainStringResult;
    let handlePress;
    let height;
    let iconSource;
    let intl4;
    let intl6;
    let items;
    let label;
    let obj5;
    let obj7;
    let obj9;
    let onClick;
    let sublabel;
    let tmp46;
    if (null != id) {
      const tmp75 = closure_8;
      if (tmp75) {
        let tmp12;
        let tmp = flag2;
        if (tmp) {
          let obj2 = { iconSource: height(stateFromStores[21]), IconComponent: channel(stateFromStores[22]).ChatPlusIcon, label: intl4.string(channel(stateFromStores[23]).t["3hF1W4"]), sublabel: formatToPlainStringResult, handlePress: callback1 };
          intl4 = channel(stateFromStores[23]).intl;
          formatToPlainStringResult = undefined;
          if (null != stateFromStores) {
            const intl5 = channel(stateFromStores[23]).intl;
            let obj3 = { recipient: tmp35 };
            formatToPlainStringResult = intl5.formatToPlainString(channel(stateFromStores[23]).t["Sh/xNN"], obj3);
          }
          tmp12 = obj2;
        } else {
          let obj = { iconSource: null, IconComponent: null, label: null, handlePress: null };
          if (flag3) {
            obj.iconSource = height(stateFromStores[24]);
            obj.IconComponent = channel(stateFromStores[25]).GroupPlusIcon;
            const intl3 = channel(stateFromStores[23]).intl;
            obj.label = intl3.string(channel(stateFromStores[23]).t["LR+Ptf"]);
            obj.handlePress = function handlePress() {
              const tmp = closure_1_13;
              if (null != invitableGameOrganizationsFullSubLabel.getChannel(closure_1_13)) {
                const obj4 = channel(stateFromStores[20]);
                const groupDMAddMembersAction = obj4.getGroupDMAddMembersAction(tmp, id.MEMBER_LIST);
                const tmp10 = id;
                if ("open" === groupDMAddMembersAction) {
                  const tmp8Result = channel(stateFromStores[26]);
                  if (tmp8Result.UNSAFE_isDismissibleContentDismissed(channel(stateFromStores[27]).DismissibleContent.GDM_INVITE_REMINDER)) {
                    onClick();
                  } else {
                    const obj = { onClick };
                    height(stateFromStores[28])(obj);
                  }
                } else {
                  const tmp8Result2 = channel(stateFromStores[20]);
                  const result = tmp8Result2.showGroupDMAddMembersRoadblock(groupDMAddMembersAction, tmp10.MEMBER_LIST);
                }
              }
            };
            tmp12 = obj;
          } else if (c4) {
            obj.iconSource = height(stateFromStores[29]);
            obj.IconComponent = channel(stateFromStores[30]).SettingsIcon;
            const intl2 = channel(stateFromStores[23]).intl;
            obj.label = intl2.string(channel(stateFromStores[23]).t.z9Mqln);
            obj.handlePress = function handlePress() {
              channel = invitableGameOrganizationsFullSubLabel.getChannel(id);
              if (null != channel) {
                const obj = channel(stateFromStores[31]);
                const result = obj.openChannelMembersActionSheet(channel.id, channel.guild_id);
              }
            };
            tmp12 = obj;
          } else {
            obj.iconSource = height(stateFromStores[24]);
            obj.IconComponent = channel(stateFromStores[25]).GroupPlusIcon;
            const intl = channel(stateFromStores[23]).intl;
            let tmp10 = channel;
            obj.label = intl.string(channel(stateFromStores[23]).t["Ab/6S0"]);
            obj.handlePress = function handlePress() {
              channel = invitableGameOrganizationsFullSubLabel.getChannel(id);
              if (null != channel) {
                const obj = channel(stateFromStores[32]);
                const result = obj.dismissGlobalKeyboard();
                const obj3 = { source: constants.CHAT_SIDEBAR };
                const obj2 = channel(stateFromStores[33]);
                const result1 = obj2.showInstantInviteActionSheet(channel, obj3);
              }
            };
            tmp12 = obj;
          }
        }
        let obj4 = { style: height.wrapper, onLayout, children: tmp46(Stack, obj5) };
        ({ label, iconSource, IconComponent, handlePress, sublabel } = tmp12);
        let tmp42Result = null;
        obj5 = { spacing: flag2, children: items };
        Stack = channel(stateFromStores[34]).Stack;
        const tmp43 = c5;
        const tmp44 = height;
        tmp46 = onLayout;
        const tmp49 = flag2;
        if (c5) {
          const obj6 = { icon: closure_16(channel(stateFromStores[35]).RowButton.Icon, obj7), onPress: handlePress, label, subLabel: sublabel, arrow: true };
          const RowButton = channel(stateFromStores[35]).RowButton;
          obj7 = { source: iconSource, IconComponent };
          tmp42Result = tmp42(RowButton, obj6);
        }
        items = [tmp42Result, ];
        let tmp42Result2 = null;
        if (closure_6) {
          tmp42Result2 = null;
          if (null != recipientId) {
            const obj8 = {
              icon: closure_16(Icon, obj9),
              onPress() {
                        return height(stateFromStores[37])(recipientId, first.DM_MEMBER_LIST);
                      },
              label: intl6.string(height(stateFromStores[38])["wkSug+"]),
              subLabel: invitableGameOrganizationsFullSubLabel,
              disabled: null != invitableGameOrganizationsFullSubLabel,
              arrow: true
            };
            const RowButton2 = channel(stateFromStores[35]).RowButton;
            obj9 = { IconComponent: channel(stateFromStores[36]).ExperimentalBannerPlusIcon };
            Icon = channel(stateFromStores[35]).RowButton.Icon;
            intl6 = channel(stateFromStores[23]).intl;
            tmp42Result2 = tmp42(RowButton2, obj8);
          }
        }
        items[1] = tmp42Result2;
        let closure_0 = tmp42(tmp43, obj4);
        height = c9 * constants + (c9 - 1) * tmp49 + tmp44.wrapper.paddingTop;
        let layoutKey;
        if (first != null) {
          layoutKey = tmp72.layoutKey;
        }
        if (layoutKey === combined) {
          height = tmp72.height;
        }
        return {
          listActionRenderer() {
                return closure_0;
              },
          listActionHeight() {
                return height;
              }
        };
      }
    }
    return callback1;
  }, items5);
};
