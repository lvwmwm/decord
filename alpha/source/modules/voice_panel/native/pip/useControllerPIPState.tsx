// Module ID: 20338
// Function ID: 20339
// Name: useControllerPIPState
// Dependencies: [32, 19, 5150, 5480, 5151, 16051, 11997, 5483, 5481, 19171, 504, 5221, 11117, 10031, 1661, 20339, 20340, 20275, 20341, 20342, 2]
// Exports: useControllerPIPState

// Module 20338 (useControllerPIPState)
import FramesConstants from "FramesConstants" /* 5481 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5483 */;
import VoicePanelConstants from "VoicePanelConstants" /* 11997 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5150 */;
import FramesStore from "FramesStore" /* 5480 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import PIPSpeakerStore from "PIPSpeakerStore" /* 16051 */;
import size_mod from "module_2" /* 2 */;

let channel, connectedActivityLocation, targetDimensions;

let _slicedToArray = _slicedToArray_mod;
const VoicePanelModes = VoicePanelConstants.VoicePanelModes;
const ActivityPanelModes = ActivityPanelConstants.ActivityPanelModes;
const asLaunched = FramesConstants.asLaunched;
let closure_12 = { code: "(function useControllerPIPStateTsx1(){let[scale,pipAvoidanceSpecs,windowDimensions,safeArea]=this.__closure;return{scale:scale.get(),pipAvoidanceSpecs:pipAvoidanceSpecs.get(),windowDimensions:windowDimensions.get(),safeArea:safeArea.get()};})" };
let closure_13 = { code: "(function useControllerPIPStateTsx2(current){let[clampPIPScale,workletPipStateWidth,workletPipStateContainerHeight,workletPipStateShowSecondaryPIP,scale]=this.__closure;const newScale=clampPIPScale({scale:current.scale,width:workletPipStateWidth,containerHeight:workletPipStateContainerHeight,showSecondaryPIP:workletPipStateShowSecondaryPIP,windowDimensions:current.windowDimensions,safeArea:current.safeArea,pipAvoidanceSpecs:current.pipAvoidanceSpecs});if(current.scale!==newScale){scale.set(newScale);}})" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/voice_panel/native/pip/useControllerPIPState.tsx");

export function useControllerPIPState(channelId) {
  let _undefined;
  let c3;
  let connected;
  let constants;
  let constants2;
  let containerHeight;
  let dimensions;
  let focusedId;
  let id;
  let mainFrame;
  let participant;
  let pipAvoidanceSpecs;
  let safeArea;
  let showSecondaryPIP;
  let tmp12;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp31;
  let width;
  let windowDimensions;
  const f123055 = () => layoutManager.getTargetDimensions(focusedId);
  channelId = channelId.channelId;
  ({ connected, focusedId } = channelId);
  const layoutManager = channelId.layoutManager;
  const mode = channelId.mode;
  _slicedToArray = undefined;
  let tmp = channelId;
  ({ windowDimensions, pipAvoidanceSpecs, safeArea } = channelId);
  let tmp3 = channelId(layoutManager[14]);
  const useSharedValue = tmp3.useSharedValue;
  let obj = channelId(layoutManager[15]);
  const sharedValue = useSharedValue(obj.getVoicePanelPIPScaleCached());
  size = { id: "fill", mode: "AnalyticEvents", width: false, height: null, containerHeight: "isArray", showSecondaryPIP: "backgroundColor", scale: sharedValue };
  const ref = react.useRef(size);
  const items = [PIPSpeakerStore];
  const obj4 = channelId(layoutManager[10]);
  const stateFromStores = obj4.useStateFromStores(items, () => PIPSpeakerStore.getSpeakerId(channelId));
  const tmp8 = focusedId(layoutManager[9])(channelId);
  let closure_2 = tmp8;
  let obj5 = channelId(layoutManager[10]);
  const items1 = [EmbeddedActivitiesStore, FramesStore, ChannelStore];
  const items2 = [channelId, tmp8, mode];
  const stateFromStores1 = obj5.useStateFromStores(items1, () => {
    const obj = channel;
    channel = channel.getChannel(channelId);
    let isVocalResult;
    if (channel != null) {
      isVocalResult = channel.isVocal();
    }
    if (isVocalResult) {
      const tmp3 = closure_2;
      if (!tmp3) {
        return false;
      }
    }
    const tmp4 = asLaunched(mainFrame.getMainFrame());
    if (null != tmp4) {
      if (tmp4.data.activityPanelMode === constants2.PIP) {
        return true;
      }
    }
    const obj3 = connectedActivityLocation;
    connectedActivityLocation = connectedActivityLocation.getConnectedActivityLocation();
    if (null == connectedActivityLocation) {
      return false;
    } else {
      const obj5 = channelId(layoutManager[11]);
      const embeddedActivityLocationChannelId = obj5.getEmbeddedActivityLocationChannelId(connectedActivityLocation);
      const channel1 = obj.getChannel(embeddedActivityLocationChannelId);
      let result = null != channel1;
      const activityPanelMode = obj3.getActivityPanelMode();
      const tmp14 = channelId;
      const tmp15 = layoutManager;
      if (result) {
        const tmp14Result = tmp14(tmp15[12]);
        result = tmp14Result.isActivityInTextSupportedForChannel(channel1);
      }
      if (result) {
        result = embeddedActivityLocationChannelId !== tmp;
      }
      let tmp10 = activityPanelMode === constants2.PIP;
      if (tmp10) {
        tmp10 = mode === constants.PIP || embeddedActivityLocationChannelId !== channelId;
      }
      if (result) {
        result = tmp10;
      }
      return result;
    }
  }, items2);
  let tmp10 = focusedId(layoutManager[16])(channelId);
  [tmp12, c3] = _slicedToArray(react.useState(f123055), 2);
  const tmp11 = _slicedToArray(react.useState(f123055), 2);
  const obj6 = channelId(layoutManager[17]);
  const pIPMode = obj6.getPIPMode({ channelId, connected, manuallyFocusedId: focusedId, mode, selfHasVideo: tmp10 });
  let obj3 = { connected, mode, focusedId, participantTargetDimensions: tmp12, selfHasVideo: tmp10, showSecondaryPIP: stateFromStores1 };
  let tmp14 = focusedId(layoutManager[18])(channelId, layoutManager, focusedId, stateFromStores, obj3);
  ({ participant, dimensions } = tmp14);
  let obj7 = { id, showSecondaryPIP: stateFromStores1, mode: pIPMode };
  const merged = Object.assign(ref.current);
  const merged1 = Object.assign(dimensions);
  id = undefined;
  const tmp7 = focusedId;
  if (participant != null) {
    id = participant.id;
  }
  const tmpResult = tmp(layoutManager[13]);
  let result = tmpResult.cheapWorkletShallowEqual(obj7, ref.current);
  closure_2 = !result;
  const effect = obj2.useEffect(() => {
    const tmp = closure_2;
    if (tmp) {
      ref.current = obj7;
    }
  });
  if (result) {
    obj7 = ref.current;
  }
  ({ containerHeight, showSecondaryPIP, width } = obj7);
  const items3 = [closure_12, sharedValue, pipAvoidanceSpecs, windowDimensions, safeArea];
  [tmp21, tmp22, tmp23, tmp24, tmp25] = items3;
  function useControllerPIPStateTsx1() {
    const obj = { scale: _undefined.get(), pipAvoidanceSpecs: _undefined2.get(), windowDimensions: _undefined3.get(), safeArea: _undefined4.get() };
    return obj;
  }
  const items4 = [tmp22, tmp23, tmp24, tmp25];
  useControllerPIPStateTsx1.__closure = items4;
  useControllerPIPStateTsx1.__workletHash = 9801015138445;
  useControllerPIPStateTsx1.__initData = tmp21;
  const items5 = [closure_13, , , , , ];
  const useAnimatedReaction = tmp(tmp2[14]).useAnimatedReaction;
  tmp(layoutManager[14]);
  items5[1] = tmp(layoutManager[17]).clampPIPScale;
  items5[2] = width;
  items5[3] = containerHeight;
  items5[4] = showSecondaryPIP;
  items5[5] = sharedValue;
  let c0;
  let c1;
  let c2;
  _slicedToArray = undefined;
  let c4;
  [tmp26, tmp27, tmp28, tmp29, tmp30, tmp31] = items5;
  function useControllerPIPStateTsx2(scale) {
    const obj = { scale: scale.scale, width, containerHeight, showSecondaryPIP, windowDimensions: scale.windowDimensions, safeArea: scale.safeArea, pipAvoidanceSpecs: scale.pipAvoidanceSpecs };
    const tmp = _undefined(obj);
    if (scale.scale !== tmp) {
      const result = _undefined2.set(tmp);
    }
  }
  const items6 = [tmp27, tmp28, tmp29, tmp30, tmp31];
  useControllerPIPStateTsx2.__closure = items6;
  useControllerPIPStateTsx2.__workletHash = 10990805193654;
  useControllerPIPStateTsx2.__initData = tmp26;
  const animatedReaction = useAnimatedReaction(useControllerPIPStateTsx1, useControllerPIPStateTsx2);
  const items7 = [focusedId, layoutManager, tmp12];
  const effect1 = obj2.useEffect(() => {
    const f146282 = (safeAreaState) => {
      targetDimensions = targetDimensions.getTargetDimensions(closure_1_1);
      const obj = channelId(layoutManager[13]);
      if (obj.cheapWorkletShallowEqual(safeAreaState, targetDimensions)) {
        targetDimensions = safeAreaState;
      }
      return targetDimensions;
    };
    _undefined(f146282);
    return layoutManager.subscribeFromItem(function updateParticipantDimensions() {
      _undefined(f146282);
    });
  }, items7);
  tmp7(layoutManager[19])(channelId, layoutManager, pIPMode);
  return obj7;
}
