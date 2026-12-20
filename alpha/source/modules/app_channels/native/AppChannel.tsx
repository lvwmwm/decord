// Module ID: 19773
// Function ID: 19774
// Name: AppChannel
// Dependencies: [19, 17, 19774, 1071, 21, 575, 5299, 19366, 2029, 11977, 7420, 19440, 19775, 16801, 19439, 12675, 7804, 5867, 12677, 12681, 19778, 7966, 19779, 19782, 1114, 7735, 6023, 1418, 11144, 5841, 5482, 19783, 9191, 11215, 19784, 11943, 2]
// Exports: default

// Module 19773 (AppChannel)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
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
import InsetFrame from "InsetFrame" /* 19366 */;
import getInlineFramePresentationDefault from "getInlineFramePresentation" /* 19440 */;
import ConjureFrameUpdateStore from "ConjureFrameUpdateStore" /* 19774 */;
import FrameSurfaceState from "FrameSurfaceState" /* 19782 */;
import useAppChannelClosedDefault from "useAppChannelClosed" /* 19783 */;
import useChannelAppFrameTeardownDefault from "useChannelAppFrameTeardown" /* 19784 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size_mod from "module_2" /* 2 */;

let c9;
let metroImportAll;
let metroImportDefault;
let size;
function OpenAppChannel(applicationId) {
  let bottom;
  let channel;
  let frame;
  let headerVisible;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let items2;
  let items3;
  let items4;
  let left;
  let state;
  let surface;
  applicationId = applicationId.applicationId;
  ({ channel, surface, headerVisible } = applicationId);
  if (headerVisible === undefined) {
    headerVisible = true;
  }
  let top;
  left = undefined;
  let num2;
  let id;
  const tmp3 = headerVisible(top[8])();
  let obj = applicationId(top[9]);
  const channelDockHeight = obj.useChannelDockHeight();
  const tmp6 = closure_12(Math.max(tmp3, channelDockHeight));
  const insets = headerVisible(top[10])().insets;
  top = insets.top;
  ({ bottom, left } = insets);
  const right = insets.right;
  let bound = bottom;
  if (channel.type === id.GUILD_APP) {
    const _Math = Math;
    bound = Math.max(0, bottom - PX_20);
  }
  num2 = 0;
  if (channelDockHeight <= 0) {
    num2 = bound;
  }
  const items = [top, num2, left, right, headerVisible];
  const memo = left.useMemo(() => {
    const rect = { top, bottom: num2, left, right };
    return getInlineFramePresentationDefault(rect, headerVisible);
  }, items);
  ({ frame, state } = headerVisible(top[12])({ applicationId, surface }));
  headerVisible(top[12])({ applicationId, surface });
  headerVisible(top[13])(applicationId, surface);
  const tmpResult = headerVisible(top[14]);
  tmpResult(state === applicationId(top[12]).FrameLifecycleState.Launched);
  let tmp16 = null;
  const obj2 = left;
  const tmpResult3 = headerVisible(top[15]);
  if (state === applicationId(top[12]).FrameLifecycleState.Launched) {
    tmp16 = applicationId;
  }
  tmpResult3(tmp16);
  let id1;
  const tmp4Result = applicationId(top[16]);
  const isConjureChannelCandidate = tmp4Result.useIsConjureChannelCandidate(channel, "AppChannel");
  const tmp19 = num2;
  if (frame != null) {
    id1 = frame.id;
  }
  id = channel.id;
  const items1 = [id];
  const tmp19Result = tmp19(id1);
  const callback = obj2.useCallback((id) => {
    const obj = transitionToChannel;
    obj.transitionToMessage(id, id.id);
  }, items1);
  if (applicationId(top[12]).FrameLifecycleState.Launched === state) {
    let tmp33Result;
    const obj3 = { frameId: frame.id, level: applicationId(top[19]).FrameStackLevel.WithinAppContent, presentation: memo };
    const tmpResult4 = headerVisible(top[18]);
    const tmp30 = closure_7(tmpResult4, obj3);
    let tmp28Result = null;
    if (tmp19Result) {
      let framedUpdateBar;
      const ConjureFrameUpdateBarContent = tmp4(tmp2[20]).ConjureFrameUpdateBarContent;
      if (channel.type === id.GUILD_APP) {
        framedUpdateBar = tmp6.framedUpdateBar;
      }
      const obj4 = {
        style: framedUpdateBar,
        onReload() {
              const obj = ConjurePreviewActionCreators;
              return obj.reloadConjureAppFrames(applicationId, { refresh: true });
            }
      };
      tmp28Result = tmp28(ConjureFrameUpdateBarContent, obj4);
    }
    const obj5 = { style: tmp6.container, children: items4 };
    if (channel.type === id.GUILD_APP) {
      const obj6 = { style: tmp6.frameStage, children: items2 };
      items2 = [tmp28Result, ];
      const obj7 = { children: tmp30 };
      items2[1] = closure_7(applicationId(top[7]).InsetFrameCard, obj7);
      tmp33Result = tmp33(tmp34, obj6);
    } else {
      const obj8 = { children: items3 };
      items3 = [tmp30, tmp28Result];
      tmp33Result = tmp33(closure_9, obj8);
    }
    items4 = [tmp33Result, ];
    let tmp28Result2 = null;
    if (isConjureChannelCandidate) {
      const obj9 = { channelId: id, onOpenChat: callback };
      tmp28Result2 = tmp28(tmp(tmp2[22]), obj9);
    }
    items4[1] = tmp28Result2;
    return closure_8(right, obj5);
  } else if (applicationId(top[12]).FrameLifecycleState.RenderingElsewhere === state) {
    const obj10 = { description: intl5.string(applicationId(top[24]).t["2KIDX+"]) };
    const FrameSurfaceExplanation4 = tmp4(tmp2[23]).FrameSurfaceExplanation;
    intl5 = tmp4(tmp2[24]).intl;
    return closure_7(FrameSurfaceExplanation4, obj10);
  } else if (applicationId(top[12]).FrameLifecycleState.NoApplication === state) {
    const obj11 = { description: intl4.string(applicationId(top[24]).t.izggZO) };
    const FrameSurfaceExplanation3 = tmp4(tmp2[23]).FrameSurfaceExplanation;
    intl4 = tmp4(tmp2[24]).intl;
    return closure_7(FrameSurfaceExplanation3, obj11);
  } else if (applicationId(top[12]).FrameLifecycleState.DoesNotSupportSurface === state) {
    const obj12 = { description: intl3.string(applicationId(top[24]).t["iUWcU/"]) };
    const FrameSurfaceExplanation2 = tmp4(tmp2[23]).FrameSurfaceExplanation;
    intl3 = tmp4(tmp2[24]).intl;
    return closure_7(FrameSurfaceExplanation2, obj12);
  } else if (applicationId(top[12]).FrameLifecycleState.Error === state) {
    const obj13 = { heading: intl.string(applicationId(top[24]).t.VquUff), error: intl2.string(applicationId(top[24]).t["Sd9D/R"]) };
    const FrameSurfaceExplanation = tmp4(tmp2[23]).FrameSurfaceExplanation;
    intl = tmp4(tmp2[24]).intl;
    intl2 = tmp4(tmp2[24]).intl;
    return closure_7(FrameSurfaceExplanation, obj13);
  } else {
    return closure_7(applicationId(top[23]).FrameSurfaceLoading, {});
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
  const tmp = closure_11();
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
      const obj7 = { style: tmp.icon, children: metroImportDefault(ConjureAppIconTileDefault, obj8) };
      obj8 = { applicationId: null, name: null, size: 64 };
      ({ id: obj3.applicationId, name: obj3.name } = data);
      tmp4Result = tmp4(View, obj7);
    }
  }
  const obj14 = { icon: tmp4Result, heading: name, action: metroImportDefault(Button, obj15) };
  name = undefined;
  if (data != null) {
    name = data.name;
  }
  obj15 = { text: intl.string(intl6.t.PPYvuv), onPress: onLaunch };
  Button = tmp2(5841).Button;
  intl = tmp2(1114).intl;
  return metroImportDefault(FrameSurfaceExplanation, obj14);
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
const ChannelTypes = Constants.ChannelTypes;
({ jsx: metroImportDefault, jsxs: metroImportAll, Fragment: c9 } = Fragment);
const PX_20 = nativeDefault.space.PX_20;
let createStyles = createStyles_mod;
let obj = { icon: size };
size = { width: 64, height: 64, borderRadius: nativeDefault.radii.lg, overflow: "hidden" };
let closure_11 = createStyles.createStyles(obj);
createStyles = createStyles_mod;
let closure_12 = createStyles.createStyles((paddingBottom) => {
  let obj2;
  let obj3;
  const obj = { container: obj2, frameStage: obj3, framedUpdateBar: { position: "relative", borderRadius: nativeDefault.radii.lg } };
  obj2 = { flex: 1, paddingBottom };
  obj3 = { paddingTop: nativeDefault.space.PX_0, paddingBottom: PX_20, gap: nativeDefault.space.PX_8 };
  const merged = Object.assign(InsetFrame.insetFrameStage);
  ({ position: "relative", borderRadius: nativeDefault.radii.lg });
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
    const FrameSurfaceExplanation = tmp(19782).FrameSurfaceExplanation;
    intl = tmp(1114).intl;
    intl2 = tmp(1114).intl;
    result = metroImportDefault(FrameSurfaceExplanation, obj2);
  } else {
    const obj3 = { applicationId: application_id, channel };
    result = metroImportDefault(AppChannel, obj3);
  }
  return result;
};
