// Module ID: 14959
// Function ID: 14960
// Name: TouchableStreamPreview
// Dependencies: [19, 17, 5588, 5986, 502, 5250, 5262, 5330, 5590, 1071, 21, 5398, 5395, 575, 14960, 6013, 504, 1114, 6239, 12511, 12514, 5969, 5987, 5934, 14964, 5939, 5925, 2]
// Exports: default

// Module 14959 (TouchableStreamPreview)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5969 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6239 */;
import StreamActionCreators from "StreamActionCreators" /* 12511 */;
import transitionToStreamDefault from "transitionToStream" /* 12514 */;
import ExperimentalJoinStreamAbstractUI from "ExperimentalJoinStreamAbstractUI" /* 14960 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import GameConsoleStore from "GameConsoleStore" /* 5588 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5986 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import GuildStore from "GuildStore" /* 5262 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import VoiceStateStore from "VoiceStateStore" /* 5590 */;
import createStyles_mod from "createStyles" /* 5398 */;
import ColorUtils_mod from "ColorUtils" /* 5395 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let ColorUtils;
let StyleSheet;
let closure_4;
let obj2;
let obj3;
let obj4;
let obj5;
let tmp5;
const StreamKeyUtils = tmp5(5987);
function JoinStreamIllustration() {
  return <React3 style={closure_14().illustration}>{jsx(ExperimentalJoinStreamAbstractUI.ExperimentalJoinStreamAbstractUI, { width: "100%", height: "100%", resizeMode: "cover" })}</React3>;
}
function renderIllustratedFallback(arg0) {
  let tmp = null;
  if (!arg0) {
    tmp = <JoinStreamIllustration />;
  }
  return tmp;
}
function StreamPreviewContainer(illustrated) {
  let disableTransition;
  let disabled;
  let flag2;
  let items6;
  let items7;
  let obj7;
  let style;
  let tmp10;
  ({ style, disableTransition } = illustrated);
  let flag = illustrated.illustrated;
  if (flag === undefined) {
    flag = false;
  }
  const stream = illustrated.stream;
  const channel = illustrated.channel;
  let stringResult3;
  let c6;
  let onPress;
  const tmp = closure_14();
  let closure_4 = tmp;
  const tmp3 = stream;
  let obj = disableTransition(stream[15]);
  const isChannelFullResult = obj.isChannelFull(channel, VoiceStateStore, GuildStore);
  let obj2 = disableTransition(stream[16]);
  const items = [stringResult3];
  const stateFromStores = obj2.useStateFromStores(items, () => null != stringResult3.getRemoteSessionId());
  const items1 = [PermissionStore];
  const obj3 = disableTransition(stream[16]);
  const stateFromStores1 = obj3.useStateFromStores(items1, () => !PermissionStore.can(Permissions.CONNECT, channel));
  const items2 = [VoiceStateStore];
  const obj4 = disableTransition(stream[16]);
  let stateFromStores2 = obj4.useStateFromStores(items2, () => VoiceStateStore.isInChannel(channel.id));
  const items3 = [c6, onPress];
  const items4 = [channel.id, stream.ownerId];
  const obj5 = disableTransition(stream[16]);
  const stateFromStores3 = obj5.useStateFromStores(items3, () => {
    const isSelfStreamHiddenResult = stream.ownerId === AuthenticationStore.getId() && ApplicationStreamingStore.isSelfStreamHidden(channel.id);
    return isSelfStreamHiddenResult;
  }, items4);
  const intl = disableTransition(stream[17]).intl;
  let stringResult = intl.string(disableTransition(stream[17]).t["7Xq/nV"]);
  stringResult3 = stringResult;
  c6 = false;
  if (stateFromStores) {
    const intl4 = tmp2(tmp3[17]).intl;
    const stringResult1 = intl4.string(disableTransition(tmp3[17]).t.gcnYT2);
    stringResult3 = stringResult1;
    c6 = true;
    flag2 = true;
    tmp10 = stringResult1;
  } else {
    if (!stateFromStores2) {
      stateFromStores2 = stateFromStores3;
    }
    flag2 = false;
    tmp10 = stringResult;
    if (!stateFromStores2) {
      let flag3;
      if (isChannelFullResult) {
        const intl3 = tmp2(tmp3[17]).intl;
        const stringResult2 = intl3.string(disableTransition(tmp3[17]).t.rZfiNq);
        stringResult3 = stringResult2;
        c6 = true;
        flag3 = true;
        stringResult = stringResult2;
      } else {
        flag3 = false;
        if (stateFromStores1) {
          const intl2 = tmp2(tmp3[17]).intl;
          stringResult3 = intl2.string(tmp2(tmp3[17]).t.TVBCKZ);
          c6 = true;
          flag3 = true;
          stringResult = stringResult3;
        }
      }
      flag2 = flag3;
      tmp10 = stringResult;
    }
  }
  const items5 = [stream, disableTransition, onPress];
  onPress = channel.useCallback(() => {
    const obj = SelectedChannelActionCreatorsDefault;
    const voiceChannel = obj.selectVoiceChannel(stream.channelId);
    const obj2 = StreamActionCreators;
    obj2.watchStream(stream);
    const tmp7 = disableTransition;
    if (tmp7) {
      const tmpResult = ChannelRTCActionCreatorsDefault;
      const result = tmpResult.rebuildRTCActiveChannels();
    } else {
      transitionToStreamDefault(stream);
    }
    const selectParticipant = ChannelRTCActionCreatorsDefault.selectParticipant;
    const channelId = tmp3.channelId;
    ChannelRTCActionCreatorsDefault;
    const tmp5Result = StreamKeyUtils;
    const participant = selectParticipant(channelId, tmp5Result.encodeStreamKey(tmp3));
    if (onPress != null) {
      onPress();
    }
  }, items5);
  onPress(tmp3[23])(() => {
    if (channel.isGuildStageVoice()) {
      const obj = StreamActionCreators;
      obj.watchStream(stream, { noFocus: true });
    }
  });
  onPress(tmp3[24]);
  if (flag) {
    const obj6 = {
      stream,
      ctaText: tmp10,
      style: items6,
      onPress,
      disabled: flag2,
      renderFallback: renderIllustratedFallback,
      children(arg0) {
          return <React3 style={arg0 ? closure_4.illustratedCtaWrapper : closure_4.ctaWrapper}>{null}</React3>;
        }
    };
    items6 = [tmp.touchable, style];
    obj7 = obj6;
  } else {
    obj7 = { stream, ctaText: tmp10, style: items7, onPress, disabled: flag2, children: null };
    items7 = [tmp.touchable, style];
  }
  return <tmp17 {...obj7} />;
}
({ StyleSheet, View: closure_4 } = react_native);
const Permissions = Constants.Permissions;
const jsx = Fragment.jsx;
let createStyles = createStyles_mod;
let obj = { touchable: { borderRadius: 5, overflow: "hidden" }, ctaWrapper: obj2, ctaBackground: obj3, ctaText: { lineHeight: 20 }, illustratedCtaWrapper: obj4, illustration: obj5 };
obj2 = { alignItems: "center", justifyContent: "center", backgroundColor: ColorUtils.hexWithOpacity(nativeDefault.unsafe_rawColors.PRIMARY_700, 0.7) };
createStyles = createStyles.createStyles;
let merged = Object.assign(StyleSheet.absoluteFillObject);
ColorUtils = ColorUtils_mod;
obj3 = { height: 40, paddingHorizontal: 16, borderRadius: 20, backgroundColor: nativeDefault.unsafe_rawColors.PRIMARY_500, justifyContent: "center", alignItems: "center" };
obj4 = { alignItems: "center", justifyContent: "center" };
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj5 = {};
const merged2 = Object.assign(StyleSheet.absoluteFillObject);
let closure_14 = createStyles(obj);
let result = size.fileFinishedImporting("components_native/TouchableStreamPreview.tsx");

export default function VoiceChannelSettingsStreamPreview(arg0) {
  let closure_0;
  _require = arg0;
  const items = [ApplicationStreamingStore];
  const obj = require("get initialized");
  const stateFromStores = obj.useStateFromStores(items, () => ApplicationStreamingStore.getStreamForUser(closure_0.userId, closure_0.guildId));
  const items1 = [ChannelStore];
  const obj2 = require("get initialized");
  const stateFromStores1 = obj2.useStateFromStores(items1, () => {
    let channel = null;
    if (null != stateFromStores) {
      channel = ChannelStore.getChannel(tmp.channelId);
    }
    return channel;
  });
  let tmp3 = null;
  if (null != stateFromStores) {
    tmp3 = null;
    if (null != stateFromStores1) {
      const merged = Object.assign(arg0);
      tmp3 = <StreamPreviewContainer stream={stateFromStores} channel={stateFromStores1} />;
    }
  }
  return tmp3;
};
