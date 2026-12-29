// Module ID: 19950
// Function ID: 19951
// Name: AppChannel
// Dependencies: [19, 17, 19951, 1071, 21, 575, 5398, 19537, 9303, 19952, 9304, 1114, 2030, 7519, 12151, 12141, 19628, 19953, 12178, 19627, 12924, 7906, 5966, 12928, 12176, 19956, 8070, 19957, 7836, 6122, 1419, 11306, 5940, 5581, 14352, 9311, 11377, 19960, 12107, 2]
// Exports: default

// Module 19950 (AppChannel)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl4 from "intl" /* 1114 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1419 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import transitionToChannel from "transitionToChannel" /* 5966 */;
import FastImageDefault from "FastImage" /* 6122 */;
import ApplicationActionCreators from "ApplicationActionCreators" /* 7836 */;
import ConjurePreviewActionCreators from "ConjurePreviewActionCreators" /* 8070 */;
import useIsUsingClientThemeDefault from "useIsUsingClientTheme" /* 9303 */;
import useActiveTheme from "useActiveTheme" /* 9304 */;
import openChannelSecondaryViewChat from "openChannelSecondaryViewChat" /* 9311 */;
import ConjureAppIconTileDefault from "ConjureAppIconTile" /* 11306 */;
import conjureDMAppChannel from "conjureDMAppChannel" /* 11377 */;
import useChannelContentGate from "useChannelContentGate" /* 12107 */;
import useAppChannelClosedDefault from "useAppChannelClosed" /* 14352 */;
import InsetFrame from "InsetFrame" /* 19537 */;
import getInlineFramePresentationDefault from "getInlineFramePresentation" /* 19628 */;
import ConjureFrameUpdateStore from "ConjureFrameUpdateStore" /* 19951 */;
import FrameSurfaceState from "FrameSurfaceState" /* 19952 */;
import useChannelAppFrameTeardownDefault from "useChannelAppFrameTeardown" /* 19960 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let c9;
let metroImportAll;
let metroImportDefault;
let size;
function AppChannelMessage(arg0) {
  let description;
  let heading;
  let str;
  ({ description, heading } = arg0);
  const obj = { heading, description, descriptionColor: str };
  str = "text-muted";
  const tmp = useIsUsingClientThemeDefault();
  const FrameSurfaceExplanation = FrameSurfaceState.FrameSurfaceExplanation;
  const tmp2 = metroImportDefault;
  if (tmp) {
    str = "text-default";
  }
  return tmp2(FrameSurfaceExplanation, obj);
}
function AppChannelError() {
  let obj3;
  const obj = useActiveTheme;
  const isCustomThemeActive = obj.useIsCustomThemeActive();
  const intl = intl4.intl;
  const stringResult = intl.string(intl4.t.VquUff);
  const intl2 = intl4.intl;
  const stringResult1 = intl2.string(intl4.t["Sd9D/R"]);
  const FrameSurfaceExplanation = FrameSurfaceState.FrameSurfaceExplanation;
  const tmp4 = metroImportDefault;
  if (isCustomThemeActive) {
    obj3 = { heading: stringResult, description: stringResult1, descriptionColor: "text-default" };
    const obj2 = { heading: stringResult, description: stringResult1, descriptionColor: "text-default" };
  } else {
    obj3 = { heading: stringResult, error: stringResult1 };
  }
  return tmp4(FrameSurfaceExplanation, obj3);
}
function OpenAppChannel(applicationId) {
  let bottom;
  let channel;
  let frame;
  let headerVisible;
  let intl;
  let intl2;
  let intl3;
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
  const tmp3 = headerVisible(top[12])();
  const insets = headerVisible(top[13])().insets;
  top = insets.top;
  ({ bottom, left } = insets);
  const right = insets.right;
  const useConnectedConjureAppsDockHeight = applicationId(top[14]).useConnectedConjureAppsDockHeight;
  applicationId(top[14]);
  let obj = applicationId(top[15]);
  const connectedConjureAppsDockHeight = useConnectedConjureAppsDockHeight(obj.useChannelDockHeight(), bottom, channel.id);
  const tmp7 = closure_12(Math.max(tmp3, connectedConjureAppsDockHeight));
  let bound = bottom;
  if (channel.type === id.GUILD_APP) {
    const _Math = Math;
    bound = Math.max(0, bottom - PX_20);
  }
  num2 = 0;
  if (connectedConjureAppsDockHeight <= 0) {
    num2 = bound;
  }
  const items = [top, num2, left, right, headerVisible];
  const memo = left.useMemo(() => {
    const rect = { top, bottom: num2, left, right };
    return getInlineFramePresentationDefault(rect, headerVisible);
  }, items);
  ({ frame, state } = headerVisible(top[17])({ applicationId, surface }));
  headerVisible(top[17])({ applicationId, surface });
  headerVisible(top[18])(applicationId, surface);
  const tmpResult = headerVisible(top[19]);
  tmpResult(state === applicationId(top[17]).FrameLifecycleState.Launched);
  let tmp17 = null;
  const obj2 = left;
  const tmpResult3 = headerVisible(top[20]);
  if (state === applicationId(top[17]).FrameLifecycleState.Launched) {
    tmp17 = applicationId;
  }
  tmpResult3(tmp17);
  let id1;
  const tmp4Result = applicationId(top[21]);
  const isConjureChannelCandidate = tmp4Result.useIsConjureChannelCandidate(channel, "AppChannel");
  const tmp20 = num2;
  if (frame != null) {
    id1 = frame.id;
  }
  id = channel.id;
  const items1 = [id];
  const tmp20Result = tmp20(id1);
  const callback = obj2.useCallback((id) => {
    const obj = transitionToChannel;
    obj.transitionToMessage(id, id.id);
  }, items1);
  if (applicationId(top[17]).FrameLifecycleState.Launched === state) {
    let tmp38Result;
    const obj3 = { frameId: frame.id, level: applicationId(top[24]).FrameStackLevel.WithinAppContent, presentation: memo };
    const tmpResult4 = headerVisible(top[23]);
    const tmp35 = closure_7(tmpResult4, obj3);
    let tmp33Result = null;
    if (tmp20Result) {
      let framedUpdateBar;
      const ConjureFrameUpdateBarContent = tmp4(tmp2[25]).ConjureFrameUpdateBarContent;
      if (channel.type === id.GUILD_APP) {
        framedUpdateBar = tmp7.framedUpdateBar;
      }
      const obj4 = {
        style: framedUpdateBar,
        onReload() {
              const obj = ConjurePreviewActionCreators;
              return obj.reloadConjureAppFrames(applicationId, { refresh: true });
            }
      };
      tmp33Result = tmp33(ConjureFrameUpdateBarContent, obj4);
    }
    const obj5 = { style: tmp7.container, children: items4 };
    if (channel.type === id.GUILD_APP) {
      const obj6 = { style: tmp7.frameStage, children: items2 };
      items2 = [tmp33Result, ];
      const obj7 = { children: tmp35 };
      items2[1] = closure_7(applicationId(top[7]).InsetFrameCard, obj7);
      tmp38Result = tmp38(tmp39, obj6);
    } else {
      const obj8 = { children: items3 };
      items3 = [tmp35, tmp33Result];
      tmp38Result = tmp38(closure_9, obj8);
    }
    items4 = [tmp38Result, ];
    let tmp33Result2 = null;
    if (isConjureChannelCandidate) {
      const obj9 = { channelId: id, onOpenChat: callback };
      tmp33Result2 = tmp33(tmp(tmp2[27]), obj9);
    }
    items4[1] = tmp33Result2;
    return closure_8(right, obj5);
  } else if (applicationId(top[17]).FrameLifecycleState.RenderingElsewhere === state) {
    const obj10 = { description: intl3.string(applicationId(top[11]).t["2KIDX+"]) };
    intl3 = tmp4(tmp2[11]).intl;
    return closure_7(AppChannelMessage, obj10);
  } else if (applicationId(top[17]).FrameLifecycleState.NoApplication === state) {
    const obj11 = { description: intl2.string(applicationId(top[11]).t.izggZO) };
    intl2 = tmp4(tmp2[11]).intl;
    return closure_7(AppChannelMessage, obj11);
  } else if (applicationId(top[17]).FrameLifecycleState.DoesNotSupportSurface === state) {
    const obj12 = { description: intl.string(applicationId(top[11]).t["iUWcU/"]) };
    intl = tmp4(tmp2[11]).intl;
    return closure_7(AppChannelMessage, obj12);
  } else if (applicationId(top[17]).FrameLifecycleState.Error === state) {
    return closure_7(AppChannelError, {});
  } else {
    return closure_7(applicationId(top[9]).FrameSurfaceLoading, {});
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
  obj15 = { text: intl.string(intl4.t.PPYvuv), onPress: onLaunch };
  Button = tmp2(5940).Button;
  intl = tmp2(1114).intl;
  return metroImportDefault(FrameSurfaceExplanation, obj14);
}
function AppChannel(isActive) {
  let applicationId;
  let channel;
  let tmp5Result;
  ({ applicationId, channel } = isActive);
  isActive = isActive.isActive;
  const items = [, ];
  const tmp = undefined === isActive || isActive;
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
    },
    isActive: tmp
  };
  const tmp3 = useAppChannelClosedDefault(obj);
  if (tmp3.isClosed) {
    const obj2 = { applicationId, onLaunch: tmp4 };
    tmp5Result = tmp5(ClosedAppChannel, obj2);
  } else {
    const obj3 = { surface: memo };
    const merged = Object.assign(isActive);
    tmp5Result = tmp5(OpenAppChannel, obj3);
  }
  return tmp5Result;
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
  const isActive = channel.isActive;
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
    const obj2 = { heading: intl.string(intl4.t.tU5fiM), description: intl2.string(intl4.t.E94mJf) };
    intl = tmp(1114).intl;
    intl2 = tmp(1114).intl;
    result = metroImportDefault(AppChannelMessage, obj2);
  } else {
    const obj3 = { applicationId: application_id, channel, isActive };
    result = metroImportDefault(AppChannel, obj3);
  }
  return result;
};
