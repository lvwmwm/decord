// Module ID: 9854
// Function ID: 9855
// Name: useIsPrivateAudioOnlyCall
// Dependencies: [32, 5036, 5382, 5770, 2136, 5394, 5396, 504, 2]
// Exports: default

// Module 9854 (useIsPrivateAudioOnlyCall)
import CallConstants from "CallConstants" /* 5396 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5036 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5382 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5770 */;
import MediaEngineStore from "MediaEngineStore" /* 2136 */;
import VoiceStateStore from "VoiceStateStore" /* 5394 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

function areParticipantStatesEqual(arg0, arg1) {
  let tmp;
  let tmp2;
  [, tmp] = arg0;
  [, tmp2] = arg1;
  return tmp === tmp2;
}
const isActivityParticipant = CallConstants.isActivityParticipant;
const result = size.fileFinishedImporting("modules/video_calls/native/useIsPrivateAudioOnlyCall.tsx");

export default function useIsPrivateAudioOnlyCall(id) {
  let _private;
  let closure_1;
  _require = id;
  const tmp = _require;
  let items = [ChannelRTCStore];
  const items1 = [id];
  const obj = require("get initialized");
  const first = _slicedToArray(obj.useStateFromStores(items, () => {
    const items = [ChannelRTCStore.getSelectedParticipant(_private.id), ChannelRTCStore.getParticipantsVersion(_private.id)];
    return items;
  }, items1, areParticipantStatesEqual), 1)[0];
  let tmp4 = EmbeddedActivitiesStore.getEmbeddedActivitiesForChannel(id.id).length > 0;
  if (!tmp4) {
    tmp4 = isActivityParticipant(first);
  }
  dependencyMap = tmp4;
  const items2 = [VoiceStateStore, MediaEngineStore, ApplicationStreamingStore];
  const items3 = [id, tmp4];
  const tmpResult = tmp(504);
  return tmpResult.useStateFromStores(items2, () => {
    const isPrivateResult = _private.isPrivate() && !VoiceStateStore.hasVideo(tmp.id) && !closure_1 && 0 === ApplicationStreamingStore.getAllApplicationStreamsForChannel(tmp.id).length && 0 === ApplicationStreamingStore.getAllActiveStreamsForChannel(tmp.id).length && !MediaEngineStore.isVideoEnabled();
    return isPrivateResult;
  }, items3);
};
