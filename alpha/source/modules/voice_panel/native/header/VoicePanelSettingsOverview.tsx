// Module ID: 19268
// Function ID: 19269
// Name: VoicePanelSettingsOverview
// Dependencies: [19, 5249, 5578, 10142, 502, 5250, 2140, 5330, 1392, 5596, 1071, 5593, 9547, 21, 5398, 575, 504, 19269, 6023, 12077, 14901, 9564, 9527, 6877, 5926, 15141, 1114, 6986, 7, 6117, 19266, 9212, 7023, 7035, 18227, 8493, 7036, 572, 7880, 5226, 5753, 5970, 8447, 14929, 5835, 19270, 2128, 9550, 9567, 15224, 19271, 19256, 19257, 12345, 14391, 9513, 11147, 19272, 10949, 19273, 9519, 19274, 11403, 14924, 11337, 11338, 19275, 2]

// Module 19268 (VoicePanelSettingsOverview)
import LogAggregator from "LogAggregator" /* 7 */;
import get_initialized from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import nativeDefault from "native" /* 575 */;
import intl18 from "intl" /* 1114 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import Text_Text from "Text/Text" /* 5926 */;
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5970 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6117 */;
import LockIcon from "LockIcon" /* 6986 */;
import TableRow7 from "TableRow" /* 7023 */;
import TableRowIcon8 from "TableRowIcon" /* 7035 */;
import TableRowArrow from "TableRowArrow" /* 7036 */;
import TableSwitchRow3 from "TableSwitchRow" /* 7880 */;
import ChannelSettingsActionCreatorsDefault from "ChannelSettingsActionCreators" /* 8447 */;
import AssetRegistryDefault from "AssetRegistry" /* 8493 */;
import showShareActionSheet from "showShareActionSheet" /* 9212 */;
import FormComponents from "FormComponents" /* 9513 */;
import useIsSecureFramesVerified from "useIsSecureFramesVerified" /* 9527 */;
import SecureFramesConstants from "SecureFramesConstants" /* 9547 */;
import SecureFramesPlatformUtilsDefault from "SecureFramesPlatformUtils" /* 9550 */;
import useIsSecureFramesUIEnabled from "useIsSecureFramesUIEnabled" /* 9564 */;
import StageChannelUnifiedCallExperiment from "StageChannelUnifiedCallExperiment" /* 12077 */;
import ChannelCallConnectingScreen from "ChannelCallConnectingScreen" /* 14929 */;
import WrenchIcon from "WrenchIcon" /* 18227 */;
import VoicePanelSettingsActionCreators from "VoicePanelSettingsActionCreators" /* 19266 */;
import getChannelInfoSubtitleDefault from "getChannelInfoSubtitle" /* 19269 */;
import react from "react" /* 19 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5249 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5578 */;
import ChannelCallLifecycleStore from "ChannelCallLifecycleStore" /* 10142 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import MediaEngineStore from "MediaEngineStore" /* 2140 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import UserStore from "UserStore" /* 1392 */;
import SortedVoiceStateStore from "SortedVoiceStateStore" /* 5596 */;
import Constants from "Constants" /* 1071 */;
import CallConstants from "CallConstants" /* 5593 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let set;

let closure_14;
let closure_15;
let closure_16;
let closure_17;
let closure_19;
let closure_20;
let closure_21;
let map1;
let obj2;
let obj3;
class VoicePanelSettingsOverviewHeader {
  constructor(arg0) {
    let channelId;
    let intl;
    let intl2;
    let items3;
    let items4;
    let items5;
    ({ guildId: require, channelId } = arg0);
    const tmp = closure_22();
    const items = [SortedVoiceStateStore];
    const obj = get_initialized;
    let stateFromStores = obj.useStateFromStores(items, () => {
      const voiceStatesForChannelAlt = SortedVoiceStateStore.getVoiceStatesForChannelAlt(channelId, require);
      const substr = voiceStatesForChannelAlt.slice(0, 2);
      const mapped = substr.map((user) => user.user);
      return getChannelInfoSubtitleDefault(require, channelId, mapped, voiceStatesForChannelAlt.length - mapped.length);
    });
    const items1 = [ChannelStore];
    const items2 = [channelId];
    const obj2 = get_initialized;
    const stateFromStores1 = obj2.useStateFromStores(items1, () => ChannelStore.getChannel(channelId), items2);
    const tmp7 = channelId(6023)(stateFromStores1);
    const obj3 = StageChannelUnifiedCallExperiment;
    const isStageUnifiedCall = obj3.useIsStageUnifiedCall(stateFromStores1, "VoicePanelSettingsOverviewHeader");
    const tmp9 = channelId(14901)(channelId);
    const obj4 = useIsSecureFramesUIEnabled;
    let isSecureFramesUIEnabled = obj4.useIsSecureFramesUIEnabled({ channelId });
    const obj5 = useIsSecureFramesVerified;
    let isCallSecureFramesVerified = obj5.useIsCallSecureFramesVerified({ channelId });
    const obj6 = { style: tmp.headerContainer, children: items4 };
    const obj7 = { style: tmp.channelTitleWrapper, children: items3 };
    items3 = [, ];
    const obj8 = { style: tmp.channelTitle, variant: "heading-lg/semibold", lineClamp: 1, accessibilityRole: "header", children: tmp7 };
    const tmp13 = channelId(6877);
    const tmp14 = channelId(6877);
    items3[0] = closure_19(Text_Text.Text, obj8);
    const tmp6 = channelId;
    if (isCallSecureFramesVerified) {
      const obj9 = { style: tmp.secureFramesIcon, size: "xs", accessibilityLabel: intl.string(intl18.t.mR9cf3) };
      const ShieldLockIcon = tmp2(15141).ShieldLockIcon;
      intl = tmp2(1114).intl;
      isCallSecureFramesVerified = tmp15(ShieldLockIcon, obj9);
    }
    items3[1] = isCallSecureFramesVerified;
    items4 = [closure_20(tmp14, obj7), , ];
    const obj10 = { style: tmp.channelSubtitle, variant: "body-sm/medium", accessibilityRole: "summary", children: stateFromStores };
    const Text = tmp2(5926).Text;
    if (isStageUnifiedCall) {
      stateFromStores = tmp9;
    }
    items4[1] = closure_19(Text, obj10);
    if (isSecureFramesUIEnabled) {
      const obj11 = { style: tmp.secureFrames, children: items5 };
      items5 = [, ];
      const tmp6Result = tmp6(6877);
      items5[0] = closure_19(LockIcon.LockIcon, { size: "xxs", color: "status-positive" });
      const obj12 = { variant: "body-xs/medium", color: "status-positive", children: intl2.string(intl18.t["3BogKe"]) };
      const Text2 = tmp2(5926).Text;
      intl2 = tmp2(1114).intl;
      items5[1] = closure_19(Text2, obj12);
      isSecureFramesUIEnabled = tmp12(tmp6Result, obj11);
    }
    items4[2] = isSecureFramesUIEnabled;
    return closure_20(tmp13, obj6);
  }
}
function ShareActivityLogsButton() {
  let TableRowIcon;
  let intl;
  let obj2;
  const callback = react.useCallback(() => {
    let intl;
    const items = [closure_1_15];
    const obj = LogAggregator;
    const json = obj.stringify(items);
    if ("" === json) {
      const obj2 = { text: intl.string(intl18.t["i+9VWy"]) };
      const open = ToastActionCreatorsDefault.open;
      ToastActionCreatorsDefault;
      intl = tmp(tmp2[26]).intl;
      open("EMBEDDED_ACTIVITIES_SHARE_EMPTY_LOGS_ERROR_MESSAGE", obj2);
    } else {
      const tmpResult = VoicePanelSettingsActionCreators;
      const result = tmpResult.closeVoicePanelSettingsActionSheet();
      const obj3 = { message: json };
      const tmpResult2 = showShareActionSheet;
      tmpResult2.showShareActionSheet(obj3, "Activity Logs");
    }
  }, []);
  let obj = { onPress: callback, icon: closure_19(TableRowIcon, obj2), label: intl.string(intl18.t.iQzQs3), trailing: closure_19(TableRowArrow.TableRowArrow, {}) };
  const TableRow = TableRow7.TableRow;
  obj2 = { IconComponent: WrenchIcon.WrenchIcon, source: AssetRegistryDefault };
  TableRowIcon = TableRowIcon8.TableRowIcon;
  intl = intl18.intl;
  return closure_19(TableRow, obj);
}
function ActivityDebugToggle() {
  let TableRowIcon;
  let intl;
  let intl2;
  let obj3;
  let showActivitiesDebugOverlay;
  let obj = get_initialized;
  const items = [ChannelCallLifecycleStore];
  const stateFromStores = obj.useStateFromStores(items, () => showActivitiesDebugOverlay.getShowActivitiesDebugOverlay());
  const callback = react.useCallback((visible) => {
    const obj = DispatcherDefault;
    const obj2 = { type: "EMBEDDED_ACTIVITY_SET_DEBUG_OVERLAY_VISIBILITY", visible };
    obj.dispatch(obj2);
  }, []);
  let obj2 = { icon: closure_19(TableRowIcon, obj3), accessibilityHint: intl.string(intl18.t["qv5/SP"]), value: stateFromStores, onValueChange: callback, label: intl2.string(intl18.t["qv5/SP"]) };
  const TableSwitchRow = TableSwitchRow3.TableSwitchRow;
  obj3 = { IconComponent: WrenchIcon.WrenchIcon, source: AssetRegistryDefault };
  TableRowIcon = TableRowIcon8.TableRowIcon;
  intl = intl18.intl;
  intl2 = intl18.intl;
  return closure_19(TableSwitchRow, obj2);
}
({ AnalyticsSections: map1, Permissions: closure_14, RPC_APPLICATION_LOGGING_CATEGORY: closure_15 } = Constants);
({ isStreamParticipant: closure_16, ParticipantTypes: closure_17 } = CallConstants);
let closure_18 = SecureFramesConstants.SECURE_FRAMES_CALL_VERIFICATION_BOTTOM_SHEET_KEY;
({ jsx: closure_19, jsxs: closure_20, Fragment: closure_21 } = Fragment);
let createStyles = createStyles_mod;
let obj = { headerContainer: { alignItems: "center" }, channelTitleWrapper: obj2, channelTitle: { flexShrink: 1, textAlign: "center" }, channelSubtitle: { marginTop: 4, marginHorizontal: 16, textAlign: "center" }, secureFrames: obj3, secureFramesIcon: { marginStart: 4 } };
obj2 = { maxWidth: "100%", paddingHorizontal: nativeDefault.space.PX_16, flexDirection: "row", alignItems: "center", justifyContent: "center", marginTop: 8 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderRadius: nativeDefault.radii.sm, marginTop: 8, padding: 4, gap: 4 };
const authStore5 = createStyles(obj);
const memoResult = react.memo(function VoicePanelSettingsOverview(guildId) {
  let AWmdd9;
  let TableRow;
  let TableRowIcon;
  let TableRowIcon2;
  let TableRowIcon3;
  let TableRowIcon4;
  let TableRowIcon5;
  let TableRowIcon6;
  let TableRowIcon7;
  let formatToPlainString;
  let intl;
  let intl10;
  let intl11;
  let intl12;
  let intl13;
  let intl14;
  let intl16;
  let intl17;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let items18;
  let items19;
  let obj12;
  let obj13;
  let obj15;
  let obj19;
  let obj21;
  let obj23;
  let obj25;
  let obj27;
  let obj29;
  let obj31;
  let obj34;
  let selfDeaf;
  let str;
  let tmp20Result;
  guildId = guildId.guildId;
  const channelId = guildId.channelId;
  let stateFromStores;
  let stateFromStores4;
  let isSecureFramesUIEnabled;
  const tmp = guildId;
  const tmp2 = stateFromStores;
  let obj = guildId(stateFromStores[16]);
  let items = [ChannelStore];
  stateFromStores = obj.useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  const DeveloperMode = guildId(stateFromStores[39]).DeveloperMode;
  const setting = DeveloperMode.useSetting();
  let obj2 = guildId(stateFromStores[16]);
  const items1 = [SortedVoiceStateStore];
  const stateFromStores1 = obj2.useStateFromStores(items1, () => SortedVoiceStateStore.getVoiceStatesForChannelAlt(channelId, guildId));
  const items2 = [UserStore];
  const items3 = [stateFromStores, stateFromStores1];
  const obj3 = guildId(stateFromStores[16]);
  const stateFromStoresArray = obj3.useStateFromStoresArray(items2, function() {
    if (null != stateFromStores) {
      if (stateFromStores.isPrivate()) {
        const _Set = Set;
        const self = this;
        const self2 = this;
        const items = [];
        const recipients = obj.recipients;
        set = new Set(stateFromStores1.map((user) => user.user.id));
        for (const item10020 of recipients) {
          let tmp6 = item10020;
          let user = UserStore.getUser(item10020);
          let hasItem = null == user;
          let tmp9 = user;
          if (!hasItem) {
            hasItem = set.has(tmp6);
          }
          if (!hasItem) {
            let arr = items.push(tmp9);
          }
          continue;
        }
        return items;
      }
    }
    return [];
  }, items3);
  const items4 = [MediaEngineStore];
  const obj4 = guildId(stateFromStores[16]);
  const stateFromStores2 = obj4.useStateFromStores(items4, () => selfDeaf.isSelfDeaf());
  const callback = stateFromStores1.useCallback(() => {
    const obj = channelId(stateFromStores[40]);
    obj.toggleSelfDeaf();
  }, []);
  const items5 = [stateFromStores4];
  const obj5 = guildId(stateFromStores[16]);
  const stateFromStores3 = obj5.useStateFromStores(items5, () => ChannelRTCStore.getVoiceParticipantsHidden(channelId));
  const items6 = [stateFromStores4, AuthenticationStore];
  const obj6 = guildId(stateFromStores[16]);
  stateFromStores4 = obj6.useStateFromStores(items6, () => {
    const selectedParticipant = ChannelRTCStore.getSelectedParticipant(channelId);
    let id = null;
    if (authStore3(selectedParticipant)) {
      id = null;
      if (selectedParticipant.stream.ownerId !== AuthenticationStore.getId()) {
        id = selectedParticipant.id;
      }
    }
    return id;
  });
  const items7 = [channelId, stateFromStores3];
  const items8 = [channelId];
  const callback1 = stateFromStores1.useCallback(() => {
    const obj = ChannelRTCActionCreatorsDefault;
    const result = obj.toggleVoiceParticipantsHidden(channelId, !stateFromStores3);
  }, items7);
  const items9 = [guildId];
  const callback2 = stateFromStores1.useCallback(() => {
    const obj = VoicePanelSettingsActionCreators;
    const result = obj.closeVoicePanelSettingsActionSheet();
    const obj2 = ChannelSettingsActionCreatorsDefault;
    obj2.open(channelId);
  }, items8);
  const items10 = [channelId];
  const callback3 = stateFromStores1.useCallback(() => {
    const obj = VoicePanelSettingsActionCreators;
    const result = obj.closeVoicePanelSettingsActionSheet();
    const obj2 = ChannelCallConnectingScreen;
    const result1 = obj2.showVoiceSettingsActionSheet(guildId);
  }, items9);
  const items11 = [channelId, stateFromStores4];
  const callback4 = stateFromStores1.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    const obj2 = { channelId };
    obj.openLazy(asyncRequire(19270, dependencyMap.paths), closure_18, obj2);
  }, items10);
  const callback5 = stateFromStores1.useCallback(() => {
    if (null != stateFromStores4) {
      const obj = SecureFramesPlatformUtilsDefault;
      const result = obj.openSecureFramesStreamVerification(tmp, channelId);
    }
  }, items11);
  const obj7 = guildId(stateFromStores[48]);
  const isCallRTCConnectionEmpty = obj7.useIsCallRTCConnectionEmpty();
  const obj8 = guildId(stateFromStores[48]);
  const isStreamRTCConnectionEmpty = obj8.useIsStreamRTCConnectionEmpty(stateFromStores4);
  const items12 = [stateFromStores4, stateFromStores3];
  const items13 = [channelId];
  const obj9 = guildId(stateFromStores[16]);
  const stateFromStores5 = obj9.useStateFromStores(items12, () => {
    let applicationId;
    const selectedParticipant = ChannelRTCStore.getSelectedParticipant(channelId);
    let type;
    if (selectedParticipant != null) {
      type = selectedParticipant.type;
    }
    if (type === constants2.ACTIVITY) {
      applicationId = selectedParticipant.applicationId;
    } else {
      const currentEmbeddedActivity = EmbeddedActivitiesStore.getCurrentEmbeddedActivity();
      applicationId = undefined;
      if (currentEmbeddedActivity != null) {
        applicationId = currentEmbeddedActivity.applicationId;
      }
      if (applicationId == null) {
        applicationId = null;
      }
    }
    return applicationId;
  }, items13);
  let tmp18 = stateFromStores5;
  if (stateFromStores5 == null) {
    let application_id;
    if (stateFromStores != null) {
      application_id = stateFromStores.application_id;
    }
    tmp18 = application_id;
  }
  if (tmp18 == null) {
    tmp18 = null;
  }
  const obj10 = { applicationId: tmp18, shouldFetch: null != tmp18, entryPoint: str, location: "VoicePanelSettingsOverview", onBeforeOpen: tmp(tmp2[30]).closeVoicePanelSettingsActionSheet };
  str = "voice_channel";
  const tmp21 = channelId(tmp2[49]);
  if (null != stateFromStores5) {
    str = "activity";
  }
  const tmp21Result = tmp21(obj10);
  const items14 = [PermissionStore];
  const items15 = [channelId];
  const tmp23 = channelId(tmp2[50])(stateFromStores);
  const tmpResult = tmp(tmp2[16]);
  const stateFromStores6 = tmpResult.useStateFromStores(items14, () => {
    const obj = { channelId };
    return PermissionStore.canWithPartialContext(constants.MANAGE_CHANNELS, obj);
  }, items15);
  const tmpResult4 = tmp(tmp2[51]);
  const canInviteMembers = tmpResult4.useCanInviteMembers(channelId);
  const tmpResult5 = tmp(tmp2[52]);
  const inviteMembersCallback = tmpResult5.useInviteMembersCallback(channelId);
  const tmp27 = channelId(tmp2[53])(stateFromStores);
  const tmpResult6 = tmp(tmp2[21]);
  isSecureFramesUIEnabled = tmpResult6.useIsSecureFramesUIEnabled({ channelId });
  const tmp29 = channelId(tmp2[54])(stateFromStores, "VoicePanelSettingsOverview");
  const children = [closure_19(VoicePanelSettingsOverviewHeader, { guildId, channelId }), , , , , , , ];
  let tmp32Result = null;
  const tmp31 = closure_21;
  if (null != tmp21Result) {
    const obj11 = { hasIcons: true, children: closure_19(TableRow, obj12) };
    const VoicePanelFormSection = tmp(tmp2[55]).VoicePanelFormSection;
    obj12 = { onPress: tmp21Result.onEdit, icon: closure_19(TableRowIcon, obj13), label: tmp21Result.label, trailing: closure_19(tmp(tmp2[36]).TableRowArrow, {}) };
    TableRow = tmp(tmp2[32]).TableRow;
    obj13 = { IconComponent: tmp(tmp2[56]).MagicWandIcon };
    TableRowIcon = tmp(tmp2[33]).TableRowIcon;
    tmp32Result = tmp32(VoicePanelFormSection, obj11);
  }
  children[1] = tmp32Result;
  let tmp32Result8 = null;
  if (tmp27) {
    const obj14 = { hasIcons: false, children: closure_19(channelId(tmp2[57]), obj15) };
    const VoicePanelFormSection2 = tmp(tmp2[55]).VoicePanelFormSection;
    obj15 = { channel: stateFromStores, analyticsSection: constants.CHANNEL_ACTION_SHEET };
    tmp32Result8 = tmp32(VoicePanelFormSection2, obj14);
  }
  children[2] = tmp32Result8;
  let tmp32Result10 = stateFromStores6 || tmp23;
  if (tmp32Result10) {
    let tmp32Result9 = stateFromStores6;
    const VoicePanelFormSection3 = tmp(tmp2[55]).VoicePanelFormSection;
    if (stateFromStores6) {
      const obj16 = { onPress: callback2, label: intl.string(tmp(tmp2[26]).t.XPDhcc), subLabel: intl2.string(tmp(tmp2[26]).t.w7ZEot), trailing: closure_19(tmp(tmp2[36]).TableRowArrow, {}) };
      const TableRow2 = tmp(tmp2[32]).TableRow;
      intl = tmp(tmp2[26]).intl;
      intl2 = tmp(tmp2[26]).intl;
      tmp32Result9 = tmp32(TableRow2, obj16);
    }
    const obj17 = { hasIcons: false, children: tmp32Result9 };
    tmp32Result10 = tmp32(VoicePanelFormSection3, obj17);
  }
  children[3] = tmp32Result10;
  const VoicePanelFormSection4 = tmp(tmp2[55]).VoicePanelFormSection;
  const obj18 = { onPress: callback3, icon: closure_19(TableRowIcon2, obj19), label: intl3.string(tmp(tmp2[26]).t.dsXapM), subLabel: intl4.string(tmp(tmp2[26]).t["16SG+O"]), trailing: closure_19(tmp(tmp2[36]).TableRowArrow, {}) };
  const TableRow3 = tmp(tmp2[32]).TableRow;
  obj19 = { IconComponent: tmp(tmp2[58]).SettingsIcon, source: channelId(tmp2[59]) };
  TableRowIcon2 = tmp(tmp2[33]).TableRowIcon;
  intl3 = tmp(tmp2[26]).intl;
  intl4 = tmp(tmp2[26]).intl;
  const items17 = [closure_19(TableRow3, obj18), , , , ];
  const obj20 = { icon: closure_19(TableRowIcon3, obj21), accessibilityHint: intl5.string(tmp(tmp2[26]).t.wjcRFX), value: stateFromStores2, onValueChange: callback, label: intl6.string(tmp(tmp2[26]).t.wjcRFX), subLabel: intl7.string(tmp(tmp2[26]).t.M3VN2U) };
  const TableSwitchRow = tmp(tmp2[38]).TableSwitchRow;
  obj21 = { IconComponent: tmp(tmp2[60]).HeadphonesSlashIcon, source: channelId(tmp2[61]) };
  TableRowIcon3 = tmp(tmp2[33]).TableRowIcon;
  intl5 = tmp(tmp2[26]).intl;
  intl6 = tmp(tmp2[26]).intl;
  intl7 = tmp(tmp2[26]).intl;
  items17[1] = closure_19(TableSwitchRow, obj20);
  const obj22 = { icon: closure_19(TableRowIcon4, obj23), accessibilityHint: intl8.string(tmp(tmp2[26]).t.ZMTRyc), value: stateFromStores3, onValueChange: callback1, label: intl9.string(tmp(tmp2[26]).t.ZMTRyc), subLabel: intl10.string(tmp(tmp2[26]).t.MlpCFS) };
  const TableSwitchRow2 = tmp(tmp2[38]).TableSwitchRow;
  obj23 = { IconComponent: tmp(tmp2[62]).VideoIcon, source: channelId(tmp2[63]) };
  TableRowIcon4 = tmp(tmp2[33]).TableRowIcon;
  intl8 = tmp(tmp2[26]).intl;
  intl9 = tmp(tmp2[26]).intl;
  intl10 = tmp(tmp2[26]).intl;
  items17[2] = closure_19(TableSwitchRow2, obj22);
  let tmp32Result11 = isSecureFramesUIEnabled && null == stateFromStores4 && !isCallRTCConnectionEmpty;
  if (tmp32Result11) {
    const obj24 = { onPress: callback4, icon: closure_19(TableRowIcon5, obj25), label: intl11.string(tmp(tmp2[26]).t.cTQI5t), subLabel: intl12.string(tmp(tmp2[26]).t.Etxti2), trailing: closure_19(tmp(tmp2[36]).TableRowArrow, {}) };
    const TableRow4 = tmp(tmp2[32]).TableRow;
    obj25 = { IconComponent: tmp(tmp2[27]).LockIcon, source: channelId(tmp2[59]) };
    TableRowIcon5 = tmp(tmp2[33]).TableRowIcon;
    intl11 = tmp(tmp2[26]).intl;
    intl12 = tmp(tmp2[26]).intl;
    tmp32Result11 = tmp32(TableRow4, obj24);
  }
  items17[3] = tmp32Result11;
  if (isSecureFramesUIEnabled) {
    isSecureFramesUIEnabled = null != stateFromStores4;
  }
  if (isSecureFramesUIEnabled) {
    isSecureFramesUIEnabled = !isStreamRTCConnectionEmpty;
  }
  if (isSecureFramesUIEnabled) {
    const obj26 = { onPress: callback5, icon: closure_19(TableRowIcon6, obj27), label: intl13.string(tmp(tmp2[26]).t.QogHld), subLabel: intl14.string(tmp(tmp2[26]).t["j5+1ed"]), trailing: closure_19(tmp(tmp2[36]).TableRowArrow, {}) };
    const TableRow5 = tmp(tmp2[32]).TableRow;
    obj27 = { IconComponent: tmp(tmp2[27]).LockIcon, source: channelId(tmp2[59]) };
    TableRowIcon6 = tmp(tmp2[33]).TableRowIcon;
    intl13 = tmp(tmp2[26]).intl;
    intl14 = tmp(tmp2[26]).intl;
    isSecureFramesUIEnabled = tmp32(TableRow5, obj26);
  }
  items17[4] = isSecureFramesUIEnabled;
  children[4] = closure_20(VoicePanelFormSection4, { hasIcons: true, children: items17 });
  let tmp30Result = stateFromStores1.length > 0 || canInviteMembers;
  if (tmp30Result) {
    const obj28 = { title: "" + formatToPlainString(AWmdd9, obj29), hasIcons: true, children: items18 };
    const VoicePanelFormSection5 = tmp(tmp2[55]).VoicePanelFormSection;
    const intl15 = tmp(tmp2[26]).intl;
    formatToPlainString = intl15.formatToPlainString;
    const _HermesInternal = HermesInternal;
    obj29 = { count: "" + stateFromStores1.length };
    AWmdd9 = tmp(tmp2[26]).t.AWmdd9;
    const _HermesInternal2 = HermesInternal;
    let tmp32Result12 = null;
    if (canInviteMembers) {
      const obj30 = { onPress: inviteMembersCallback, icon: closure_19(TableRowIcon7, obj31), label: intl16.string(tmp(tmp2[26]).t["f1+QIK"]), trailing: closure_19(tmp(tmp2[36]).TableRowArrow, {}) };
      const TableRow6 = tmp(tmp2[32]).TableRow;
      obj31 = { IconComponent: tmp(tmp2[64]).GroupPlusIcon, source: channelId(tmp2[65]) };
      TableRowIcon7 = tmp(tmp2[33]).TableRowIcon;
      intl16 = tmp(tmp2[26]).intl;
      tmp32Result12 = tmp32(TableRow6, obj30);
    }
    items18 = [
      tmp32Result12,
      stateFromStores1.map((user) => {
          let nick;
          const obj = { user: user.user, selfStream: user.voiceState.selfStream, nick, channelId, guildId, showSecureFramesUI: isSecureFramesUIEnabled, showGameActivity: true };
          nick = user.nick;
          const MemberRowItem = FormComponents.MemberRowItem;
          return closure_19(MemberRowItem, obj, user.user.id);
        }),
      stateFromStoresArray.map((user) => {
          const obj = { user, channelId, guildId, notConnected: true, showRing: true };
          return closure_19(FormComponents.MemberRowItem, obj, user.id);
        })
    ];
    tmp30Result = tmp30(VoicePanelFormSection5, obj28);
  }
  children[5] = tmp30Result;
  let tmp30Result2 = null;
  if (setting) {
    const obj32 = { title: intl17.string(tmp(tmp2[26]).t.J6rqB7), hasIcons: true, children: items19 };
    const VoicePanelFormSection6 = tmp(tmp2[55]).VoicePanelFormSection;
    intl17 = tmp(tmp2[26]).intl;
    let tmp32Result13 = null;
    if (null != stateFromStores5) {
      tmp32Result13 = tmp32(ShareActivityLogsButton, {});
    }
    items19 = [tmp32Result13, closure_19(ActivityDebugToggle, {})];
    tmp30Result2 = tmp30(VoicePanelFormSection6, obj32);
  }
  children[6] = tmp30Result2;
  let tmp32Result14 = null;
  if (null != tmp29) {
    const obj33 = { hasIcons: true, children: closure_19(tmp20Result, obj34) };
    const VoicePanelFormSection7 = tmp(tmp2[55]).VoicePanelFormSection;
    obj34 = { item: tmp29, onBeforeOpen: tmp(tmp2[30]).closeVoicePanelSettingsActionSheet };
    tmp20Result = channelId(tmp2[66]);
    tmp32Result14 = tmp32(VoicePanelFormSection7, obj33);
  }
  children[7] = tmp32Result14;
  return closure_20(tmp31, { children });
});
let result = size.fileFinishedImporting("modules/voice_panel/native/header/VoicePanelSettingsOverview.tsx");

export default memoResult;
export { VoicePanelSettingsOverviewHeader };
