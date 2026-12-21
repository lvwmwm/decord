// Module ID: 19091
// Function ID: 19092
// Name: useVoicePanelDockContextMenuItems
// Dependencies: [109, 19, 1071, 11996, 14196, 19092, 14723, 19093, 19094, 19095, 10042, 6146, 1109, 19097, 1114, 6026, 19098, 19100, 3554, 16180, 11284, 12733, 6863, 10830, 19102, 2]
// Exports: default

// Module 19091 (useVoicePanelDockContextMenuItems)
import Constants from "Constants" /* 1071 */;
import ComponentDispatchUtils from "ComponentDispatchUtils" /* 1109 */;
import intl6 from "intl" /* 1114 */;
import _modDef3554 from "module_3554" /* 3554 */;
import UserPlusIcon from "UserPlusIcon" /* 6026 */;
import ChatIcon from "ChatIcon" /* 6863 */;
import SettingsIcon from "SettingsIcon" /* 10830 */;
import ActivitiesIcon from "ActivitiesIcon" /* 12733 */;
import trackVoicePanelTabOpened from "trackVoicePanelTabOpened" /* 19097 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import react_mod from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_7;

let closure_3 = ["onPress", "isDestructive"];
let react = react_mod;
const ComponentActions = Constants.ComponentActions;
const VoicePanelDockContextMenu = "VoicePanelDockContextMenu";
const result = size.fileFinishedImporting("modules/voice_panel/native/dock/useVoicePanelDockContextMenuItems.tsx");

export default function useVoicePanelDockContextMenuItems(id, arg1) {
  let closure_0;
  let closure_5;
  let guildId;
  _require = arg1;
  guildId = react.useContext(guildId(id[3])).guildId;
  id = id.id;
  let tmp = guildId(id[4])(id, closure_7);
  closure_3 = tmp;
  let obj = require("useCanInviteMembers");
  const canInviteMembers = obj.useCanInviteMembers(id);
  const tmp3 = guildId(id[6])(id);
  react = tmp3;
  let obj2 = require("useInviteMembersCallback");
  const inviteMembersCallback = obj2.useInviteMembersCallback(id);
  const tmp5 = guildId(id[8])(id, closure_7, "dock context menu");
  closure_7 = tmp5;
  const tmp6 = guildId(id[9])(id, closure_7);
  let closure_8 = tmp6;
  const isGuildStageVoiceResult = id.isGuildStageVoice();
  let closure_9 = isGuildStageVoiceResult;
  const tmp8 = guildId(id[10])(id);
  let closure_10 = tmp8;
  let obj3 = require("StageMediaHooks");
  const isStageVideoEnabled = obj3.useIsStageVideoEnabled(id.guild_id);
  let items = [arg1];
  const callback = react.useCallback((arg0) => {
    closure_0();
    const ComponentDispatch = ComponentDispatchUtils.ComponentDispatch;
    const obj = { source: trackVoicePanelTabOpened.VoicePanelTabAnalyticsSources.DOCK_CONTEXT_MENU };
    ComponentDispatch.dispatch(arg0, obj);
  }, items);
  let items1 = [tmp, canInviteMembers, tmp3, inviteMembersCallback, , , , , , , , , , , , , , , ];
  ({ isFeatureEnabled: arr2[4], videoBlocked: arr2[5], text: arr2[6], isActive: arr2[7], onPress: arr2[8] } = tmp5);
  ({ videoSupported: arr2[9], videoBlocked: arr2[10], isVideoEnabled: arr2[11], onPress: arr2[12] } = tmp6);
  items1[13] = isGuildStageVoiceResult;
  items1[14] = tmp8;
  items1[15] = isStageVideoEnabled;
  items1[16] = callback;
  items1[17] = guildId;
  items1[18] = id;
  return react.useMemo(() => {
    let MobilePhoneShareIcon;
    let VideoIcon;
    let intl;
    let intl3;
    let intl4;
    let intl5;
    let isDestructive;
    let onPress;
    let str;
    let tmp14;
    const items = [];
    const tmp = canInviteMembers && !closure_5;
    if (tmp) {
      let obj = { label: intl.string(intl6.t["EE+P0H"]), IconComponent: UserPlusIcon.UserPlusIcon, action: inviteMembersCallback };
      const push = items.push;
      intl = intl6.intl;
      push(obj);
    }
    let tmp12 = closure_9;
    if (!tmp12) {
      tmp12 = !closure_7.isFeatureEnabled && !closure_7.videoBlocked;
    }
    const items1 = [];
    if (!tmp12) {
      const push2 = items1.push;
      const obj2 = { label: closure_7.text, IconComponent: MobilePhoneShareIcon, action: tmp14.onPress };
      tmp14 = closure_7;
      if (closure_7.isActive) {
        MobilePhoneShareIcon = tmp15(19098).MobilePhoneXIcon;
      } else {
        MobilePhoneShareIcon = tmp15(19100).MobilePhoneShareIcon;
      }
      push2(obj2);
    }
    let tmp18 = !tmp11;
    if (closure_9) {
      tmp18 = closure_10 && isStageVideoEnabled;
    }
    if (tmp18) {
      tmp18 = closure_8.videoSupported || closure_8.videoBlocked;
    }
    if (tmp18) {
      let stringResult;
      const push3 = items1.push;
      const isVideoEnabled = closure_8.isVideoEnabled;
      const intl2 = intl6.intl;
      const string = intl2.string;
      const tmp26 = _modDef3554;
      if (isVideoEnabled) {
        stringResult = string(tmp26.q0eP6a);
      } else {
        stringResult = string(tmp26.aySLZX);
      }
      const obj3 = { label: stringResult, IconComponent: VideoIcon, action: closure_8.onPress };
      if (closure_8.isVideoEnabled) {
        VideoIcon = tmp28(16180).VideoSlashIcon;
      } else {
        VideoIcon = tmp28(11284).VideoIcon;
      }
      push3(obj3);
    }
    if (!closure_9) {
      const push4 = items1.push;
      const obj4 = {
        label: intl3.string(intl6.t.aeuOoh),
        IconComponent: ActivitiesIcon.ActivitiesIcon,
        action() {
            return callback(inviteMembersCallback.VOICE_PANEL_OPEN_APP_LAUNCHER_TAB);
          }
      };
      intl3 = intl6.intl;
      push4(obj4);
    }
    const push5 = items1.push;
    const obj5 = {
      label: intl4.string(intl6.t["5KxXrK"]),
      IconComponent: ChatIcon.ChatIcon,
      action() {
        return callback(inviteMembersCallback.VOICE_PANEL_OPEN_CHAT_TAB);
      }
    };
    intl4 = intl6.intl;
    push5(obj5);
    const obj6 = {
      label: intl5.string(intl6.t.NiTd0e),
      IconComponent: SettingsIcon.SettingsIcon,
      action() {
        const obj = closure_0(id[24]);
        return obj.openVoicePanelSettingsActionSheet(guildId, closure_1_2);
      }
    };
    intl5 = intl6.intl;
    const items2 = [obj6];
    if (null != closure_3) {
      ({ onPress, isDestructive } = closure_3);
      const push6 = items2.push;
      const obj7 = { action: onPress, variant: str };
      const merged = Object.assign(_objectWithoutProperties(tmp39, closure_3));
      str = "default";
      if (isDestructive) {
        str = "destructive";
      }
      push6(obj7);
    }
    const items3 = [items, items1, items2];
    return items3.filter((item) => item.length > 0);
  }, items1);
};
