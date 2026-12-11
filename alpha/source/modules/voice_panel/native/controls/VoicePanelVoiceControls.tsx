// Module ID: 20203
// Function ID: 20204
// Name: VoicePanelVoiceControls
// Dependencies: [19, 17, 5091, 11669, 21, 5242, 575, 1659, 11670, 20198, 12948, 5066, 20079, 14450, 14687, 11629, 18750, 14434, 5761, 20204, 6947, 20214, 1113, 14470, 504, 13083, 5745, 7023, 1631, 6710, 7624, 13250, 2]

// Module 20203 (VoicePanelVoiceControls)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1113 */;
import MetaQuestUtils from "MetaQuestUtils" /* 1631 */;
import UserSettings from "UserSettings" /* 5066 */;
import Stack_Stack from "Stack/Stack" /* 5761 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7023 */;
import StageChannelUnifiedCallExperiment from "StageChannelUnifiedCallExperiment" /* 11629 */;
import VoicePanelControlsConstants from "VoicePanelControlsConstants" /* 11669 */;
import VoicePanelStateContextDefault from "VoicePanelStateContext" /* 11670 */;
import getEmbeddedActivityLaunchability from "getEmbeddedActivityLaunchability" /* 12948 */;
import useIsVoiceChannelFullDefault from "useIsVoiceChannelFull" /* 14434 */;
import MobileAudioOutputExperimentDefault from "MobileAudioOutputExperiment" /* 14450 */;
import UserSettingsVoiceProcessing from "UserSettingsVoiceProcessing" /* 14470 */;
import useSelectedActiveStreamDefault from "useSelectedActiveStream" /* 14687 */;
import useCanInviteMembers from "useCanInviteMembers" /* 18750 */;
import MobileGoLiveEntrypointExperiment from "MobileGoLiveEntrypointExperiment" /* 20079 */;
import useShowConnectedControlsDefault from "useShowConnectedControls" /* 20198 */;
import VoicePanelVoiceControlsButtons from "VoicePanelVoiceControlsButtons" /* 20204 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import module_1659 from "module_1659" /* 1659 */;
import size from "module_2" /* 2 */;

const MobileGoLiveEntrypointExperimentDefault = MobileGoLiveEntrypointExperiment;

let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let tmp;
const StreamVolumeMovedNoticeDefault = tmp(20214);
function NOOP() {

}
const ScrollView = react_native.ScrollView;
const CONTROLS_DRAWER_HEADER_EXPANDED_SIZE = VoicePanelControlsConstants.CONTROLS_DRAWER_HEADER_EXPANDED_SIZE;
({ jsx: hasOwnProperty, jsxs: metroRequire, Fragment: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { scrollView: obj2, scrollViewScreenReader: obj3, blurRegion: { height: CONTROLS_DRAWER_HEADER_EXPANDED_SIZE } };
obj2 = { flex: 1, paddingHorizontal: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, paddingHorizontal: nativeDefault.space.PX_16, marginTop: CONTROLS_DRAWER_HEADER_EXPANDED_SIZE };
let closure_8 = createStyles(obj);
let closure_9 = module_1659.createAnimatedComponent(ScrollView);
let closure_10 = react.memo(function ListItems(arg0) {
  let StreamVolumeItem;
  let channel;
  let intl;
  let intl2;
  let items2;
  let items4;
  let openTab;
  ({ channel, openTab } = arg0);
  const channelId = react.useContext(VoicePanelStateContextDefault).channelId;
  const tmp3 = useShowConnectedControlsDefault(channelId);
  const obj = getEmbeddedActivityLaunchability;
  const embeddedActivityLaunchability = obj.useEmbeddedActivityLaunchability(channelId);
  const DeveloperMode = UserSettings.DeveloperMode;
  const setting = DeveloperMode.useSetting();
  const obj2 = MobileGoLiveEntrypointExperimentDefault;
  const treatment = obj2.useConfig({ location: "VoicePanelVoiceControls" }).treatment;
  const obj3 = MobileAudioOutputExperimentDefault;
  const nonContextualStreamOutputPresent = obj3.useConfig({ location: "VoicePanelVoiceControls" }).nonContextualStreamOutputPresent;
  const tmp7 = useSelectedActiveStreamDefault(channel);
  const obj4 = StageChannelUnifiedCallExperiment;
  const isStageUnifiedCall = obj4.useIsStageUnifiedCall(channel, "VoicePanelVoiceControls");
  const obj5 = useCanInviteMembers;
  const canInviteMembers = obj5.useCanInviteMembers(channel.id);
  let tmp12 = tmp3;
  const tmp10 = useIsVoiceChannelFullDefault(channel);
  const Stack = Stack_Stack.Stack;
  if (tmp3) {
    tmp12 = isStageUnifiedCall;
  }
  if (tmp12) {
    const obj6 = { channel, openTab };
    tmp12 = hasOwnProperty(tmp4(20204).StageButtons, obj6);
  }
  const children = [tmp12, , , , , , , ];
  let tmp11Result = tmp3 && !isStageUnifiedCall;
  if (tmp11Result) {
    let tmp15Result;
    const TableRowGroup = tmp4(6947).TableRowGroup;
    const obj7 = { openTab };
    const items1 = [hasOwnProperty(VoicePanelVoiceControlsButtons.ActivitiesButton, obj7), ];
    if (MobileGoLiveEntrypointExperiment.MobileGoLiveEntrypointTreatment.SCREENSHARE_REPLACES_CHAT === treatment) {
      const obj8 = { openTab };
      tmp15Result = tmp15(tmp4(20204).ChatButton, obj8);
    } else if (MobileGoLiveEntrypointExperiment.MobileGoLiveEntrypointTreatment.SCREENSHARE_REPLACES_SOUNDBOARD === treatment) {
      const obj9 = { channel };
      tmp15Result = tmp15(tmp4(20204).SoundboardButton, obj9);
    } else {
      const obj10 = { channel };
      tmp15Result = tmp15(tmp4(20204).ScreenshareButton, obj10);
    }
    const obj11 = { hasIcons: true, children: items1 };
    items1[1] = tmp15Result;
    tmp11Result = tmp11(TableRowGroup, obj11);
  }
  children[1] = tmp11Result;
  let tmp17 = !isStageUnifiedCall;
  if (tmp17) {
    const obj12 = { channel, connected: tmp3 };
    tmp17 = hasOwnProperty(tmp4(20204).GameConsoles, obj12);
  }
  children[2] = tmp17;
  if (nonContextualStreamOutputPresent) {
    StreamVolumeItem = tmp4(20204).StreamVolumeItem;
  } else {
    StreamVolumeItem = StreamVolumeMovedNoticeDefault;
  }
  children[3] = hasOwnProperty(StreamVolumeItem, {});
  const obj13 = { title: intl.string(intl3.t.dsXapM), hasIcons: true, children: items2 };
  const TableRowGroup2 = tmp4(6947).TableRowGroup;
  intl = tmp4(1113).intl;
  items2 = [hasOwnProperty(VoicePanelVoiceControlsButtons.DeafenSwitch, {}), hasOwnProperty(VoicePanelVoiceControlsButtons.AudioRouteButton, { channel, connected: tmp3 }), , , ];
  let tmp19Result = !isStageUnifiedCall;
  if (tmp19Result) {
    const obj14 = { channelId };
    tmp19Result = tmp19(tmp4(20204).HideNonVideoParticipants, obj14);
  }
  items2[2] = tmp19Result;
  items2[3] = hasOwnProperty(VoicePanelVoiceControlsButtons.HideSelfVideo, {});
  let tmp19Result3 = tmp3 && canInviteMembers && !tmp10;
  if (tmp19Result3) {
    const obj15 = { channel, connected: tmp3 };
    tmp19Result3 = tmp19(tmp4(20204).InviteButton, obj15);
  }
  items2[4] = tmp19Result3;
  children[4] = metroRequire(TableRowGroup2, obj13);
  children[5] = hasOwnProperty(UserSettingsVoiceProcessing.VoiceProcessingOptions, {});
  const TableRowGroup3 = tmp4(6947).TableRowGroup;
  const items3 = [, ];
  const obj16 = { guildId: channel.guild_id };
  items3[0] = hasOwnProperty(VoicePanelVoiceControlsButtons.VoiceSettingsButton, obj16);
  let tmp19Result4 = null != tmp7;
  if (tmp19Result4) {
    const obj17 = { stream: tmp7 };
    tmp19Result4 = tmp19(tmp4(20204).ReportStreamIssueButton, obj17);
  }
  items3[1] = tmp19Result4;
  children[6] = metroRequire(TableRowGroup3, { hasIcons: true, children: items3 });
  let tmp11Result2 = null;
  if (tmp3) {
    tmp11Result2 = null;
    if (setting) {
      tmp11Result2 = null;
      if (embeddedActivityLaunchability === getEmbeddedActivityLaunchability.EmbeddedActivityLaunchability.CAN_LAUNCH) {
        const obj18 = { title: intl2.string(intl3.t.J6rqB7), hasIcons: true, children: items4 };
        const TableRowGroup4 = tmp4(6947).TableRowGroup;
        intl2 = tmp4(1113).intl;
        items4 = [hasOwnProperty(VoicePanelVoiceControlsButtons.LeaveActivitiesButton, {}), hasOwnProperty(VoicePanelVoiceControlsButtons.ShareActivityLogsButton, {}), hasOwnProperty(VoicePanelVoiceControlsButtons.ToggleShowActivitiesDebugOverlay, {})];
        tmp11Result2 = tmp11(TableRowGroup4, obj18);
      }
    }
  }
  children[7] = tmp11Result2;
  return metroRequire(Stack, { spacing: 24, children });
});
const scrollIndicatorInsets = { top: CONTROLS_DRAWER_HEADER_EXPANDED_SIZE };
let closure_13 = { code: "(function VoicePanelVoiceControlsTsx1({offset:offset}){let[isScrolled]=this.__closure;isScrolled.set(offset>0);})" };
const memoResult = react.memo(function VoicePanelVoiceControls(isVisible) {
  let animatedProps;
  let items6;
  let obj5;
  let onScroll;
  let tmp17;
  let tmp7;
  let tmp8;
  isVisible = isVisible.isVisible;
  let channelId;
  let gestureRef;
  let scrollerRef;
  const openTab = isVisible.openTab;
  let tmp = closure_8();
  let obj = scrollerRef;
  channelId = scrollerRef.useContext(channelId(gestureRef[8])).channelId;
  const items = [ChannelStore];
  const obj2 = isVisible(gestureRef[24]);
  const stateFromStores = obj2.useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  const obj3 = isVisible(gestureRef[7]);
  const sharedValue = obj3.useSharedValue(false);
  const items1 = [closure_13, sharedValue];
  let c0;
  [tmp7, tmp8] = items1;
  class VoicePanelVoiceControlsTsx1 {
    constructor(offset) {
      const result = _undefined.set(offset.offset > 0);
    }
  }
  const items2 = [tmp8];
  VoicePanelVoiceControlsTsx1.__closure = items2;
  VoicePanelVoiceControlsTsx1.__workletHash = 4252778421250;
  VoicePanelVoiceControlsTsx1.__initData = tmp7;
  const items3 = [sharedValue];
  const callback = scrollerRef.useCallback(VoicePanelVoiceControlsTsx1, items3);
  const tmp4Result = isVisible(gestureRef[25]);
  const animatedScrollLock = tmp4Result.useAnimatedScrollLock({ onScrollHandlerWorkletized: callback });
  gestureRef = animatedScrollLock.gestureRef;
  scrollerRef = animatedScrollLock.scrollerRef;
  ({ onScroll, animatedProps } = animatedScrollLock);
  const tmp4Result2 = isVisible(gestureRef[26]);
  const isScreenReaderEnabled = tmp4Result2.useIsScreenReaderEnabled();
  const items4 = [isVisible, scrollerRef];
  const effect = obj.useEffect(() => {
    const tmp = isVisible;
    if (tmp) {
      const current = scrollerRef.current;
      if (current != null) {
        current.scrollTo({ x: 0, y: 0, animated: false });
      }
    }
  }, items4);
  const items5 = [gestureRef];
  const memo = obj.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const enabled = Gesture.Native().enabled;
    Gesture.Native();
    const obj = MetaQuestUtils;
    const enabledResult = enabled(!obj.isMetaQuest());
    return enabledResult.simultaneousWithExternalGesture(gestureRef);
  }, items5);
  const obj4 = { gesture: memo, children: closure_6(tmp17, obj5) };
  let tmp16Result = !isScreenReaderEnabled;
  obj5 = { style: isScreenReaderEnabled ? tmp.scrollViewScreenReader : tmp.scrollView, ref: scrollerRef, onScroll, animatedProps, onMomentumScrollEnd: NOOP, scrollEventThrottle: 8.333333333333334, scrollIndicatorInsets, children: items6 };
  const GestureDetector = tmp4(tmp3[27]).GestureDetector;
  const tmp15 = closure_7;
  tmp17 = closure_9;
  if (!isScreenReaderEnabled) {
    const obj6 = { style: tmp.blurRegion };
    tmp16Result = tmp16(tmp2(tmp3[29]), obj6);
  }
  items6 = [tmp16Result, , ];
  let tmp16Result3 = null != stateFromStores;
  if (tmp16Result3) {
    const obj7 = { channel: stateFromStores, openTab };
    tmp16Result3 = tmp16(closure_10, obj7);
  }
  items6[1] = tmp16Result3;
  items6[2] = closure_5(isVisible(gestureRef[30]).SafeAreaPaddingView, { bottom: true });
  const children = [closure_5(GestureDetector, obj4), ];
  let tmp16Result4 = !isScreenReaderEnabled;
  if (tmp16Result4) {
    const obj8 = { shown: sharedValue, style: tmp.blurRegion };
    tmp16Result4 = tmp16(tmp2(tmp3[31]), obj8);
  }
  children[1] = tmp16Result4;
  return closure_6(tmp15, { children });
});
let result = size.fileFinishedImporting("modules/voice_panel/native/controls/VoicePanelVoiceControls.tsx");

export default memoResult;
