// Module ID: 19771
// Function ID: 19772
// Name: AppChannel
// Dependencies: [19, 17, 19772, 21, 5299, 575, 2029, 11977, 7420, 19438, 19773, 16798, 19437, 12674, 7804, 5867, 12676, 12680, 19776, 7966, 19777, 19780, 1114, 7735, 6023, 1418, 11144, 5841, 5482, 19781, 9191, 11215, 19782, 11943, 2]
// Exports: default

// Module 19771 (AppChannel)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl6 from "intl" /* 1114 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1418 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5482 */;
import transitionToChannel from "transitionToChannel" /* 5867 */;
import FastImageDefault from "FastImage" /* 6023 */;
import ApplicationActionCreators from "ApplicationActionCreators" /* 7735 */;
import ConjurePreviewActionCreators from "ConjurePreviewActionCreators" /* 7966 */;
import openChannelSecondaryViewChat from "openChannelSecondaryViewChat" /* 9191 */;
import ConjureAppIconTileDefault from "ConjureAppIconTile" /* 11144 */;
import conjureDMAppChannel from "conjureDMAppChannel" /* 11215 */;
import useChannelContentGate from "useChannelContentGate" /* 11943 */;
import getInlineFramePresentationDefault from "getInlineFramePresentation" /* 19438 */;
import ConjureFrameUpdateStore from "ConjureFrameUpdateStore" /* 19772 */;
import FrameSurfaceState from "FrameSurfaceState" /* 19780 */;
import useAppChannelClosedDefault from "useAppChannelClosed" /* 19781 */;
import useChannelAppFrameTeardownDefault from "useChannelAppFrameTeardown" /* 19782 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size_mod from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
let size;
function OpenAppChannel(applicationId) {
  let channel;
  let frame;
  let headerVisible;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let items2;
  let state;
  let surface;
  applicationId = applicationId.applicationId;
  ({ channel, surface, headerVisible } = applicationId);
  if (headerVisible === undefined) {
    headerVisible = true;
  }
  let top;
  let id;
  const tmp3 = headerVisible(top[6])();
  let obj = applicationId(top[7]);
  const channelDockHeight = obj.useChannelDockHeight();
  const tmp6 = closure_9(Math.max(tmp3, channelDockHeight));
  const insets = headerVisible(top[8])().insets;
  top = insets.top;
  const left = insets.left;
  const right = insets.right;
  let num = 0;
  if (channelDockHeight <= 0) {
    num = insets.bottom;
  }
  const items = [top, num, left, right, headerVisible];
  const memo = left.useMemo(() => {
    const rect = { top, bottom: num, left, right };
    return getInlineFramePresentationDefault(rect, headerVisible);
  }, items);
  ({ frame, state } = headerVisible(top[10])({ applicationId, surface }));
  headerVisible(top[10])({ applicationId, surface });
  headerVisible(top[11])(applicationId, surface);
  const tmpResult = headerVisible(top[12]);
  tmpResult(state === applicationId(top[10]).FrameLifecycleState.Launched);
  let tmp13 = null;
  const obj2 = left;
  const tmpResult3 = headerVisible(top[13]);
  if (state === applicationId(top[10]).FrameLifecycleState.Launched) {
    tmp13 = applicationId;
  }
  tmpResult3(tmp13);
  let id1;
  const tmp4Result = applicationId(top[14]);
  const isConjureChannelCandidate = tmp4Result.useIsConjureChannelCandidate(channel, "AppChannel");
  const tmp16 = num;
  if (frame != null) {
    id1 = frame.id;
  }
  id = channel.id;
  const items1 = [id];
  const tmp16Result = tmp16(id1);
  const callback = obj2.useCallback((id) => {
    const obj = transitionToChannel;
    obj.transitionToMessage(id, id.id);
  }, items1);
  if (applicationId(top[10]).FrameLifecycleState.Launched === state) {
    const obj3 = { style: tmp6.container, children: items2 };
    const obj4 = { frameId: frame.id, level: applicationId(top[17]).FrameStackLevel.WithinAppContent, presentation: memo };
    const tmpResult4 = headerVisible(top[16]);
    items2 = [id(tmpResult4, obj4), , ];
    let tmp27Result = null;
    const tmp25 = closure_7;
    const tmp26 = right;
    if (tmp16Result) {
      const obj5 = {
        onReload() {
              const obj = ConjurePreviewActionCreators;
              return obj.reloadConjureAppFrames(applicationId, { refresh: true });
            }
      };
      tmp27Result = tmp27(tmp4(tmp2[18]).ConjureFrameUpdateBarContent, obj5);
    }
    items2[1] = tmp27Result;
    let tmp27Result2 = null;
    if (isConjureChannelCandidate) {
      const obj6 = { channelId: id, onOpenChat: callback };
      tmp27Result2 = tmp27(tmp(tmp2[20]), obj6);
    }
    items2[2] = tmp27Result2;
    return tmp25(tmp26, obj3);
  } else if (applicationId(top[10]).FrameLifecycleState.RenderingElsewhere === state) {
    const obj7 = { description: intl5.string(applicationId(top[22]).t["2KIDX+"]) };
    const FrameSurfaceExplanation4 = tmp4(tmp2[21]).FrameSurfaceExplanation;
    intl5 = tmp4(tmp2[22]).intl;
    return id(FrameSurfaceExplanation4, obj7);
  } else if (applicationId(top[10]).FrameLifecycleState.NoApplication === state) {
    const obj8 = { description: intl4.string(applicationId(top[22]).t.izggZO) };
    const FrameSurfaceExplanation3 = tmp4(tmp2[21]).FrameSurfaceExplanation;
    intl4 = tmp4(tmp2[22]).intl;
    return id(FrameSurfaceExplanation3, obj8);
  } else if (applicationId(top[10]).FrameLifecycleState.DoesNotSupportSurface === state) {
    const obj9 = { description: intl3.string(applicationId(top[22]).t["iUWcU/"]) };
    const FrameSurfaceExplanation2 = tmp4(tmp2[21]).FrameSurfaceExplanation;
    intl3 = tmp4(tmp2[22]).intl;
    return id(FrameSurfaceExplanation2, obj9);
  } else if (applicationId(top[10]).FrameLifecycleState.Error === state) {
    const obj10 = { heading: intl.string(applicationId(top[22]).t.VquUff), error: intl2.string(applicationId(top[22]).t["Sd9D/R"]) };
    const FrameSurfaceExplanation = tmp4(tmp2[21]).FrameSurfaceExplanation;
    intl = tmp4(tmp2[22]).intl;
    intl2 = tmp4(tmp2[22]).intl;
    return id(FrameSurfaceExplanation, obj10);
  } else {
    return id(applicationId(top[21]).FrameSurfaceLoading, {});
  }
}
function ClosedAppChannel(arg0) {
  let Button;
  let applicationId;
  let intl;
  let name;
  let obj15;
  let obj4;
  let obj5;
  let obj8;
  let onLaunch;
  let tmp4Result;
  ({ applicationId, onLaunch } = arg0);
  const tmp = closure_8();
  const obj = ApplicationActionCreators;
  const data = obj.useApplication(applicationId).data;
  let icon;
  const FrameSurfaceExplanation = FrameSurfaceState.FrameSurfaceExplanation;
  if (data != null) {
    icon = data.icon;
  }
  if (null != icon) {
    const obj2 = { source: obj5.getApplicationIconSource(obj4), style: tmp.icon };
    obj4 = { id: null, icon: null, size: 64 };
    ({ id: obj6.id, icon: obj6.icon } = data);
    const tmp11 = FastImageDefault;
    obj5 = AvatarUtilsDefault;
    tmp4Result = tmp4(tmp11, obj2);
  } else {
    let conjureProjectId;
    if (data != null) {
      conjureProjectId = data.conjureProjectId;
    }
    tmp4Result = null;
    if (null != conjureProjectId) {
      const obj7 = { style: tmp.icon, children: metroRequire(ConjureAppIconTileDefault, obj8) };
      obj8 = { applicationId: null, name: null, size: 64 };
      ({ id: obj3.applicationId, name: obj3.name } = data);
      tmp4Result = tmp4(View, obj7);
    }
  }
  const obj14 = { icon: tmp4Result, heading: name, action: metroRequire(Button, obj15) };
  name = undefined;
  if (data != null) {
    name = data.name;
  }
  obj15 = { text: intl.string(intl6.t.PPYvuv), onPress: onLaunch };
  Button = tmp2(5841).Button;
  intl = tmp2(1114).intl;
  return metroRequire(FrameSurfaceExplanation, obj14);
}
function AppChannel(arg0) {
  let applicationId;
  let channel;
  let tmp4Result;
  ({ applicationId, channel } = arg0);
  const items = [, ];
  ({ id: arr[0], guild_id: arr[1] } = channel);
  const memo = react.useMemo(() => {
    const obj = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL, channelId: channel.id, guildId: channel.guild_id };
    return obj;
  }, items);
  let obj = {
    applicationId,
    surface: memo,
    shouldStartClosed() {
      const obj = openChannelSecondaryViewChat;
      return -1 !== obj.getChannelSecondaryViewChatIndex(channel.id);
    }
  };
  const tmp2 = useAppChannelClosedDefault(obj);
  if (tmp2.isClosed) {
    const obj2 = { applicationId, onLaunch: tmp3 };
    tmp4Result = tmp4(ClosedAppChannel, obj2);
  } else {
    const obj3 = { surface: memo };
    const merged = Object.assign(arg0);
    tmp4Result = tmp4(OpenAppChannel, obj3);
  }
  return tmp4Result;
}
const View = react_native.View;
let closure_5 = ConjureFrameUpdateStore.useConjureFrameUpdateAvailable;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { icon: size };
size = { width: 64, height: 64, borderRadius: nativeDefault.radii.lg, overflow: "hidden" };
let closure_8 = createStyles.createStyles(obj);
createStyles = createStyles_mod;
let closure_9 = createStyles.createStyles((paddingBottom) => {
  const obj = { container: obj2 };
  return obj;
});
size = size_mod;
let result = size.fileFinishedImporting("modules/app_channels/native/AppChannel.tsx");

export default function ConnectedAppChannel(channel) {
  let intl;
  let intl2;
  let result;
  channel = channel.channel;
  let application_id = channel.application_id;
  const obj = conjureDMAppChannel;
  if (application_id == null) {
    application_id = obj.useDMAppChannelApplicationId(channel);
  }
  useChannelAppFrameTeardownDefault(channel);
  const tmpResult = useChannelContentGate;
  const channelContentGate = tmpResult.useChannelContentGate(channel.guild_id, channel);
  if (null != channelContentGate) {
    const tmpResult2 = useChannelContentGate;
    result = tmpResult2.renderChannelContentGate(channelContentGate);
  } else if (null == application_id) {
    const obj2 = { heading: intl.string(intl6.t.tU5fiM), description: intl2.string(intl6.t.E94mJf) };
    const FrameSurfaceExplanation = tmp(19780).FrameSurfaceExplanation;
    intl = tmp(1114).intl;
    intl2 = tmp(1114).intl;
    result = metroRequire(FrameSurfaceExplanation, obj2);
  } else {
    const obj3 = { applicationId: application_id, channel };
    result = metroRequire(AppChannel, obj3);
  }
  return result;
};
