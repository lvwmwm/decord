// Module ID: 19266
// Function ID: 19267
// Name: CallTransferActionCreators
// Dependencies: [502, 2140, 5602, 572, 12145, 12148, 504, 5752, 2]
// Exports: carryOverOtherDeviceCallState, disconnectRemoteCall, playRemoteSoundboardSound, queryRemoteDeviceInfo, sendRemoteDeviceInfo, sendRemoteWatchedStream, setRemoteVoiceState

// Module 19266 (CallTransferActionCreators)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 5602 */;
import AudioActionCreatorsDefault from "AudioActionCreators" /* 5752 */;
import CallTransferTypes from "CallTransferTypes" /* 12145 */;
import CallTransferSession from "CallTransferSession" /* 12148 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import MediaEngineStore from "MediaEngineStore" /* 2140 */;
import size from "module_2" /* 2 */;

const MediaEngineContextTypes = Constants.MediaEngineContextTypes;
const result = size.fileFinishedImporting("modules/call_transfer/CallTransferActionCreators.tsx");

export function sendRemoteWatchedStream(from_session_id, stream_key) {
  let obj2;
  const obj = { type: CallTransferTypes.CallTransferCommandTypes.WATCHED_STREAM_STATE, stream_key };
  const sessionId = AuthenticationStore.getSessionId();
  if (null != sessionId) {
    const action = { type: "REMOTE_COMMAND", sessionId: from_session_id, payload: obj2 };
    obj2 = { from_session_id: sessionId };
    const dispatch = DispatcherDefault.dispatch;
    DispatcherDefault;
    const merged = Object.assign(obj);
    dispatch(action);
  }
}
export function queryRemoteDeviceInfo(sessionId) {
  let obj2;
  const obj = { type: CallTransferTypes.CallTransferCommandTypes.DEVICE_INFO_QUERY };
  sessionId = AuthenticationStore.getSessionId();
  if (null != sessionId) {
    const action = { type: "REMOTE_COMMAND", sessionId, payload: obj2 };
    obj2 = { from_session_id: sessionId };
    const dispatch = DispatcherDefault.dispatch;
    DispatcherDefault;
    const merged = Object.assign(obj);
    dispatch(action);
  }
}
export function sendRemoteDeviceInfo(sessionId, value, arg2) {
  let formFactor;
  let micUnavailable;
  let name;
  let obj2;
  let platform;
  let remoteControls;
  const obj = { type: CallTransferTypes.CallTransferCommandTypes.DEVICE_INFO_STATE, platform, form_factor: formFactor, name, remote_controls: remoteControls, mic_unavailable: micUnavailable };
  ({ platform, formFactor, name } = value);
  ({ remoteControls, micUnavailable } = arg2);
  sessionId = AuthenticationStore.getSessionId();
  if (null != sessionId) {
    const action = { type: "REMOTE_COMMAND", sessionId, payload: obj2 };
    obj2 = { from_session_id: sessionId };
    const dispatch = DispatcherDefault.dispatch;
    DispatcherDefault;
    const merged = Object.assign(obj);
    dispatch(action);
  }
}
export function setRemoteVoiceState(sessionId, arg1) {
  let obj2;
  let selfDeaf;
  let selfMute;
  const obj = { type: CallTransferTypes.CallTransferCommandTypes.VOICE_STATE_UPDATE, self_mute: selfMute, self_deaf: selfDeaf };
  ({ selfMute, selfDeaf } = arg1);
  sessionId = AuthenticationStore.getSessionId();
  if (null != sessionId) {
    const action = { type: "REMOTE_COMMAND", sessionId, payload: obj2 };
    obj2 = { from_session_id: sessionId };
    const dispatch = DispatcherDefault.dispatch;
    DispatcherDefault;
    const merged = Object.assign(obj);
    dispatch(action);
  }
}
export function disconnectRemoteCall(sessionId) {
  let obj2;
  const obj = { type: CallTransferTypes.CallTransferCommandTypes.DISCONNECT };
  sessionId = AuthenticationStore.getSessionId();
  if (null != sessionId) {
    const action = { type: "REMOTE_COMMAND", sessionId, payload: obj2 };
    obj2 = { from_session_id: sessionId };
    const dispatch = DispatcherDefault.dispatch;
    DispatcherDefault;
    const merged = Object.assign(obj);
    dispatch(action);
  }
}
export function playRemoteSoundboardSound(sessionId, arg1) {
  let guildId;
  let obj2;
  let soundId;
  const obj = { type: CallTransferTypes.CallTransferCommandTypes.SOUNDBOARD_PLAY, guild_id: guildId, sound_id: soundId };
  ({ guildId, soundId } = arg1);
  sessionId = AuthenticationStore.getSessionId();
  if (null != sessionId) {
    const action = { type: "REMOTE_COMMAND", sessionId, payload: obj2 };
    obj2 = { from_session_id: sessionId };
    const dispatch = DispatcherDefault.dispatch;
    DispatcherDefault;
    const merged = Object.assign(obj);
    dispatch(action);
  }
}
export function carryOverOtherDeviceCallState(channelId) {
  let obj5;
  let tmp = require;
  let obj = CallTransferSession;
  const otherDeviceCall = obj.getOtherDeviceCall(channelId);
  if (null != otherDeviceCall) {
    ({ selfDeaf: require, selfMute: importDefault } = otherDeviceCall);
    const Emitter = get_initializedDefault.Emitter;
    Emitter.batched(() => {
      let tmp = require;
      const obj = MediaEngineStore;
      if (require !== MediaEngineStore.isSelfDeaf()) {
        const obj2 = AudioActionCreatorsDefault;
        obj2.toggleSelfDeaf({ syncRemote: false, location: "carryOverCallState" });
      }
      if (!tmp) {
        tmp = importDefault === obj.getSettings().mute;
      }
      if (!tmp) {
        const obj3 = AudioActionCreatorsDefault;
        obj3.setSelfMute(MediaEngineContextTypes.DEFAULT, importDefault, false);
      }
    });
    let obj2 = { type: "CALL_TRANSFER_WATCHED_STREAM_REQUESTED", sessionId: otherDeviceCall.sessionId, channelId };
    const obj4 = DispatcherDefault;
    obj4.dispatch(obj2);
    let obj3 = { type: CallTransferTypes.CallTransferCommandTypes.WATCHED_STREAM_QUERY };
    const sessionId = otherDeviceCall.sessionId;
    const sessionId1 = AuthenticationStore.getSessionId();
    if (null != sessionId1) {
      const action = { type: "REMOTE_COMMAND", sessionId, payload: obj5 };
      obj5 = { from_session_id: sessionId1 };
      const dispatch = tmp9(572).dispatch;
      DispatcherDefault;
      const merged = Object.assign(obj3);
      dispatch(action);
    }
  }
}
