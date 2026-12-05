// Module ID: 19991
// Function ID: 19992
// Name: VoicePanelScreenshareButton
// Dependencies: [19, 5035, 21, 1630, 13402, 18606, 5186, 19971, 18600, 19992, 19972, 1113, 6653, 11547, 504, 2]
// Exports: default

// Module 19991 (VoicePanelScreenshareButton)
import Fragment from "Fragment" /* 21 */;
import NativeViewDefault from "NativeView" /* 6653 */;
import VoicePanelStateContextDefault from "VoicePanelStateContext" /* 11547 */;
import ScreenArrowIcon from "ScreenArrowIcon" /* 13402 */;
import useVoicePanelScreenshareToggleDefault from "useVoicePanelScreenshareToggle" /* 18600 */;
import MobilePhoneShareIcon2 from "MobilePhoneShareIcon" /* 18606 */;
import VoicePanelStyles from "VoicePanelStyles" /* 19971 */;
import VoicePanelAnimatedButtonWrapperDefault from "VoicePanelAnimatedButtonWrapper" /* 19972 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5035 */;
import MetaQuestUtils from "MetaQuestUtils" /* 1630 */;
import createStyles from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

function ScreenshareButtonInner(arg0) {
  let channel;
  let isActive;
  let props;
  let stringResult;
  let videoBlocked;
  let wrapperSpecs;
  ({ props, wrapperSpecs, channel } = arg0);
  const tmp = closure_7();
  const obj = VoicePanelStyles;
  const voicePanelButtonStyles = obj.useVoicePanelButtonStyles(wrapperSpecs);
  const tmp6 = useVoicePanelScreenshareToggleDefault(channel, "VoicePanelScreenshareButton", "connected button");
  ({ isActive, videoBlocked } = tmp6);
  let tmp7 = !videoBlocked;
  const onPress = tmp6.onPress;
  if (!videoBlocked) {
    tmp7 = !tmp6.isFeatureEnabled;
  }
  if (tmp7) {
    let color = voicePanelButtonStyles.iconFillMuted.color;
  } else {
    color = voicePanelButtonStyles.iconFill.color;
  }
  if (isActive) {
    color = voicePanelButtonStyles.iconFillSelected.color;
  }
  if (videoBlocked) {
    let MobilePhoneDenyIcon = tmp2(19992).MobilePhoneDenyIcon;
  } else {
    MobilePhoneDenyIcon = MobilePhoneShareIcon;
  }
  VoicePanelAnimatedButtonWrapperDefault;
  const intl = tmp2(1113).intl;
  const string = intl.string;
  const t = tmp2(1113).t;
  if (isActive) {
    stringResult = string(t.CpkXwZ);
  } else {
    stringResult = string(t.fjBNo1);
  }
  let iconBgSelected;
  if (isActive) {
    iconBgSelected = voicePanelButtonStyles.iconBgSelected;
  }
  NativeViewDefault;
  return <tmp5Result onPress={onPress} disabled={tmp7} props={props} accessibilityLabel={stringResult} style={iconBgSelected}>{null}</tmp5Result>;
}
const jsx = Fragment.jsx;
if (MetaQuestUtils.isMetaQuest()) {
  let MobilePhoneShareIcon = ScreenArrowIcon.ScreenArrowIcon;
} else {
  MobilePhoneShareIcon = MobilePhoneShareIcon2.MobilePhoneShareIcon;
}
let closure_7 = createStyles.createStyles({ iconContainer: { position: "absolute", justifyContent: "center", alignItems: "center", width: "100%", height: "100%" } });
const result = size.fileFinishedImporting("modules/voice_panel/native/controls/buttons/VoicePanelScreenshareButton.tsx");

export default function ScreenshareButton(arg0) {
  const channelId = react.useContext(VoicePanelStateContextDefault).channelId;
  const items = [ChannelStore];
  const items1 = [channelId];
  const obj = channelId(504);
  const stateFromStores = obj.useStateFromStores(items, () => ChannelStore.getChannel(channelId), items1);
  let tmp2 = null;
  if (null != stateFromStores) {
    const merged = Object.assign(arg0);
    tmp2 = <ScreenshareButtonInner channel={stateFromStores} />;
  }
  return tmp2;
};
