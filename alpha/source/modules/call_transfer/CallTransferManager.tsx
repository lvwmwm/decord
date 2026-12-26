// Module ID: 20765
// Function ID: 20766
// Name: CallTransferManager
// Dependencies: [5, 5578, 5593, 5986, 502, 5250, 2140, 5594, 1392, 1071, 6747, 5602, 3, 12147, 6754, 504, 5752, 12292, 14886, 14879, 5987, 7785, 5246, 12145, 19266, 19260, 6239, 12148, 12517, 2]

// Module 20765 (CallTransferManager)
import LoggerDefault from "Logger" /* 3 */;
import Timers from "Timers" /* 5246 */;
import Constants2 from "Constants" /* 5602 */;
import StreamKeyUtils from "StreamKeyUtils" /* 5987 */;
import NativePermissionConstants from "NativePermissionConstants" /* 6747 */;
import CallTransferExperiment2 from "CallTransferExperiment" /* 12147 */;
import CallTransferSession from "CallTransferSession" /* 12148 */;
import SoundboardActionCreators from "SoundboardActionCreators" /* 12292 */;
import StreamActionCreators from "StreamActionCreators" /* 12517 */;
import CallTransferActionCreators from "CallTransferActionCreators" /* 19266 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5578 */;
import SoundboardStore from "SoundboardStore" /* 5593 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5986 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import MediaEngineStore from "MediaEngineStore" /* 2140 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5594 */;
import UserStore from "UserStore" /* 1392 */;
import Constants from "Constants" /* 1071 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7785 */;
import size from "module_2" /* 2 */;

let allActiveStreams, c5, c6, c7;

let closure_12;
let map1;
function isRemoteControlsEnabled() {
  const CallTransferExperiment = CallTransferExperiment2.CallTransferExperiment;
  const obj = { location: CallTransferManager_str };
  return CallTransferExperiment.getConfig(obj, CallTransferExperiment2.NO_EXPOSURE).remoteControls;
}
function canObeyRemoteCommands() {
  const CallTransferExperiment = CallTransferExperiment2.CallTransferExperiment;
  const obj = { location: CallTransferManager_str };
  const remoteControls = CallTransferExperiment.getConfig(obj, CallTransferExperiment2.NO_EXPOSURE).remoteControls && null != RTCConnectionStore.getChannelId();
  return remoteControls;
}
let actions = function _playRemoteSound() {
  let obj = _asyncToGenerator(async (arg0, value) => {
    let closure_2;
    let obj6;
    let closure_0 = arg0;
    let closure_1 = value;
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj5 = { value, done: true };
        return obj5;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        let sound;
        let id;
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            sound = undefined;
            id = undefined;
            c4 = 1;
            c5 = 1;
            const obj8 = { value: obj6.maybeFetchSoundboardSounds({ disableAnalytics: true }), done: false };
            obj6 = SoundboardActionCreators;
            return obj8;
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj9 = { value, done: true };
          return obj9;
        } else {
          sound = closure_131_5.getSound(closure_0, closure_1);
          id = closure_131_8.getChannel(closure_131_10.getChannelId());
          let canMakeSoundResult = null != sound && null != id && closure_131_1(closure_131_2[18])(id);
          if (canMakeSoundResult) {
            const obj = closure_131_0(closure_131_2[19]);
            canMakeSoundResult = obj.canMakeSound(id);
          }
          if (canMakeSoundResult) {
            const obj2 = closure_131_0(closure_131_2[19]);
            canMakeSoundResult = obj2.canUseSoundboardSound(closure_131_11.getCurrentUser(), sound, id);
          }
          if (canMakeSoundResult) {
            const obj3 = closure_131_0(closure_131_2[19]);
            if (!obj3.isDeafenedInChannel(id)) {
              const obj4 = closure_131_0(closure_131_2[19]);
              obj4.playSound(sound, id.id);
            }
          }
          c5 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp41) {
        c5 = 3;
        throw tmp41;
      }
    }
  });
  return obj(...arguments);
};
({ ApplicationStreamStates: closure_12, RTCConnectionStates: map1 } = Constants);
const NativePermissionTypes = NativePermissionConstants.NativePermissionTypes;
const MediaEngineContextTypes = Constants2.MediaEngineContextTypes;
const CallTransferManager_str = "CallTransferManager";
const tmp3 = new LoggerDefault("CallTransferManager");
let closure_17 = tmp3;
class CallTransferManager extends AutomaticLifecycleManager {
  constructor() {
    const f141505 = async (arg0, value) => {
      closure_0 = arg0;
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        let c4;
        try {
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              let closure_2 = tmp;
              let closure_1 = tmp4;
              c4 = 1;
              c5 = 2;
              c6 = 1;
              const obj4 = { value: closure_0(closure_0), done: false };
              return obj4;
            }
          } else {
            if (1 === c5) {
              c4 = 0;
              closure_0 = closure_3;
              logger.error("Failed to handle remote voice command", closure_0);
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              c6 = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              c4 = 0;
            }
            c6 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp14) {
          closure_3 = tmp14;
          if (0 === c4) {
            c6 = 3;
            throw tmp14;
          } else {
            c5 = 1;
          }
        }
      }
    };
    const POST_CONNECTION_OPEN = function() {
      return closure_0(...arguments);
    };
    let applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    require = applyArgumentsResult;
    applyArgumentsResult.watchedStreamCarry = null;
    const timeout = new Timers.Timeout();
    applyArgumentsResult.watchedStreamCarryTimeout = timeout;
    applyArgumentsResult.askedDeviceInfoSessionIds = new Set();
    actions = { POST_CONNECTION_OPEN, VOICE_STATE_UPDATES: POST_CONNECTION_OPEN, PASSIVE_UPDATE_V2: POST_CONNECTION_OPEN, REMOTE_COMMAND_RECEIVED: POST_CONNECTION_OPEN, CALL_TRANSFER_WATCHED_STREAM_REQUESTED: POST_CONNECTION_OPEN, RTC_CONNECTION_STATE: POST_CONNECTION_OPEN };
    const f124564 = () => {
      const askedDeviceInfoSessionIds = f124564.askedDeviceInfoSessionIds;
      askedDeviceInfoSessionIds.clear();
      f124564.queryOtherDeviceInfo();
    };
    new Set();
    _asyncToGenerator(f141505);
    const f124565 = (arg0) => f124565.handleVoiceStateUpdates(arg0);
    _asyncToGenerator(f141505);
    const f124566 = (arg0) => f124566.handleVoiceStateUpdates(arg0);
    _asyncToGenerator(f141505);
    const f124567 = (payload) => f124567.handleRemoteCommandReceived(payload);
    _asyncToGenerator(f141505);
    const f124568 = (sessionId) => f124568.handleWatchedStreamRequested(sessionId);
    _asyncToGenerator(f141505);
    const f124569 = (arg0) => f124569.handleRTCConnectionState(arg0);
    _asyncToGenerator(f141505);
    applyArgumentsResult.actions = actions;
    let closure_0 = _asyncToGenerator(async (arg0, value) => {
      let closure_4;
      let obj10;
      let sendRemoteDeviceInfo;
      let tmp;
      let tmp9;
      function findWatchedStreamKey() {
        const id2 = id.getId();
        allActiveStreams = allActiveStreams.getAllActiveStreams();
        const found = allActiveStreams.filter((ownerId) => ownerId.ownerId !== closure_0 && ownerId.state !== constants.ENDED && ownerId.state !== constants.FAILED);
        if (0 === found.length) {
          return null;
        } else {
          const selectedParticipantId2 = selectedParticipantId.getSelectedParticipantId(found[0].channelId);
          let found1 = found.find((item) => {
            const obj = closure_2_0(sendRemoteDeviceInfo[20]);
            return obj.encodeStreamKey(item) === closure_1;
          });
          const encodeStreamKey = id2(closure_2[20]).encodeStreamKey;
          id2(closure_2[20]);
          if (found1 == null) {
            found1 = found[0];
          }
          return encodeStreamKey(found1);
        }
      }
      function applyRemoteVoiceState(self_mute, self_deaf) {
        closure_0 = self_mute;
        closure_1 = self_deaf;
        const Emitter = closure_1(closure_2[15]).Emitter;
        Emitter.batched(() => {
          let isSelfDeafResult = selfDeaf.isSelfDeaf();
          let tmp2 = self_deaf;
          const obj = selfDeaf;
          if (self_deaf !== isSelfDeafResult) {
            const obj3 = { syncRemote: false, location: _location };
            const obj2 = closure_2_1(sendRemoteDeviceInfo[16]);
            obj2.toggleSelfDeaf(obj3);
          }
          if (!tmp2) {
            if (isSelfDeafResult) {
              isSelfDeafResult = self_mute;
            }
            tmp2 = isSelfDeafResult;
          }
          if (!tmp2) {
            tmp2 = self_mute === obj.getSettings().mute;
          }
          if (!tmp2) {
            const obj4 = closure_2_1(sendRemoteDeviceInfo[16]);
            obj4.setSelfMute(constants2.DEFAULT, self_mute);
          }
        });
      }
      function playRemoteSound() {
        return closure_1_20(...arguments);
      }
      closure_0 = arg0;
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          let payload;
          let from_session_id;
          let self_mute;
          let self_deaf;
          let guild_id;
          let sound_id;
          let watchedStreamCarry;
          let stream_key;
          c7 = 2;
          const tmp4 = c6;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              let obj4 = { value, done: true };
              return obj4;
            } else {
              let closure_3 = tmp4;
              const selectedParticipantId = tmp;
              payload = closure_0.payload;
              from_session_id = undefined;
              self_mute = undefined;
              self_deaf = undefined;
              guild_id = undefined;
              sound_id = undefined;
              watchedStreamCarry = undefined;
              stream_key = undefined;
              c6 = 1;
              c7 = 1;
              return { value: "formatToPlainString", done: true };
            }
          } else if (1 === tmp4) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              from_session_id = payload.from_session_id;
              const type = payload.type;
              if (closure_0(sendRemoteDeviceInfo[23]).CallTransferCommandTypes.WATCHED_STREAM_QUERY === type) {
                const obj12 = closure_0(sendRemoteDeviceInfo[24]);
                const result = obj12.sendRemoteWatchedStream(from_session_id, findWatchedStreamKey());
                c7 = 3;
                const obj6 = { value: undefined, done: true };
                return obj6;
              } else if (closure_0(sendRemoteDeviceInfo[23]).CallTransferCommandTypes.DEVICE_INFO_QUERY === type) {
                const tmp50 = closure_0(sendRemoteDeviceInfo[24]);
                let closure_5 = tmp50;
                sendRemoteDeviceInfo = tmp50.sendRemoteDeviceInfo;
                applyArgumentsResult = from_session_id;
                c6 = 2;
                c7 = 1;
                const obj7 = { value: obj10.getLocalTransferDeviceInfo(), done: false };
                obj10 = closure_0(sendRemoteDeviceInfo[25]);
                return obj7;
              } else if (closure_0(sendRemoteDeviceInfo[23]).CallTransferCommandTypes.VOICE_STATE_UPDATE === type) {
                self_mute = payload.self_mute;
                self_deaf = payload.self_deaf;
                if (typeof self_mute === "boolean") {
                  if (typeof self_deaf === "boolean") {
                    if (closure_1_19()) {
                      applyRemoteVoiceState(self_mute, self_deaf);
                      c7 = 3;
                      return { value: "JSON", done: null };
                    } else {
                      c7 = 3;
                      return { value: "JSON", done: null };
                    }
                  }
                }
                c7 = 3;
                return { value: "JSON", done: null };
              } else if (closure_0(sendRemoteDeviceInfo[23]).CallTransferCommandTypes.DISCONNECT === type) {
                if (closure_1_19()) {
                  const obj8 = applyArgumentsResult(sendRemoteDeviceInfo[26]);
                  obj8.disconnect();
                  c7 = 3;
                  const obj9 = { value: undefined, done: true };
                  return obj9;
                } else {
                  c7 = 3;
                  return { value: "JSON", done: null };
                }
              } else if (closure_0(sendRemoteDeviceInfo[23]).CallTransferCommandTypes.SOUNDBOARD_PLAY === type) {
                guild_id = payload.guild_id;
                sound_id = payload.sound_id;
                if (typeof guild_id === "string") {
                  if (typeof sound_id === "string") {
                    if (closure_1_19()) {
                      c6 = 3;
                      c7 = 1;
                      const obj11 = { value: playRemoteSound(guild_id, sound_id), done: false };
                      return obj11;
                    } else {
                      c7 = 3;
                      return { value: "JSON", done: null };
                    }
                  }
                }
                c7 = 3;
                return { value: "JSON", done: null };
              } else {
                if (closure_0(sendRemoteDeviceInfo[23]).CallTransferCommandTypes.WATCHED_STREAM_STATE === type) {
                  watchedStreamCarry = closure_131_1.watchedStreamCarry;
                  stream_key = payload.stream_key;
                  if (null != watchedStreamCarry) {
                    if (watchedStreamCarry.sessionId === from_session_id) {
                      if (typeof stream_key !== "string") {
                        const result1 = closure_131_1.clearWatchedStreamCarry();
                        c7 = 3;
                        const obj13 = { value: undefined, done: true };
                        return obj13;
                      } else {
                        watchedStreamCarry.streamKey = stream_key;
                        const result2 = closure_131_1.maybeWatchCarriedStream();
                      }
                    }
                  }
                  c7 = 3;
                  return { value: "JSON", done: null };
                }
                c7 = 3;
                return { value: "JSON", done: null };
              }
            }
          } else if (2 === tmp4) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              const obj14 = { value, done: true };
              return obj14;
            } else {
              const obj15 = { remoteControls: closure_1_18(), micUnavailable: tmp9 };
              tmp9 = !enabled.isEnabled();
              const isEnabledResult = enabled.isEnabled();
              if (!tmp9) {
                let obj3 = applyArgumentsResult(sendRemoteDeviceInfo[14]);
                tmp9 = !obj3.didHavePermission(constants.AUDIO);
              }
              sendRemoteDeviceInfo(applyArgumentsResult, value, obj15);
              c7 = 3;
              const obj16 = { value: undefined, done: true };
              return obj16;
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj17 = { value, done: true };
            return obj17;
          } else {
            c7 = 3;
            let obj = { value: undefined, done: true };
            return obj;
          }
        } catch (tmp61) {
          c7 = 3;
          throw tmp61;
        }
      }
    });
    applyArgumentsResult.handleRemoteCommandReceived = function() {
      return closure_0(...arguments);
    };
    applyArgumentsResult.handleVoiceStateUpdates = function handleVoiceStateUpdates(voiceStates) {
      let id;
      voiceStates = voiceStates.voiceStates;
      if (voiceStates.some((userId) => userId.userId === id.getId())) {
        require.queryOtherDeviceInfo();
      }
    };
    applyArgumentsResult.handleWatchedStreamRequested = function handleWatchedStreamRequested(sessionId) {
      require.watchedStreamCarry = { sessionId: sessionId.sessionId, channelId: sessionId.channelId };
      const watchedStreamCarryTimeout = require.watchedStreamCarryTimeout;
      watchedStreamCarryTimeout.start(15000, () => closure_1_0.clearWatchedStreamCarry());
    };
    applyArgumentsResult.handleRTCConnectionState = function handleRTCConnectionState(context) {
      if (context.context === MediaEngineContextTypes.DEFAULT) {
        const result = require.maybeWatchCarriedStream();
        require.queryOtherDeviceInfo();
      }
    };
    return applyArgumentsResult;
  }
  _terminate() {
    const result = this.clearWatchedStreamCarry();
  }
  queryOtherDeviceInfo() {
    const obj = CallTransferSession;
    const otherDeviceCall = obj.getOtherDeviceCall();
    let enabled = null != otherDeviceCall;
    if (enabled) {
      const CallTransferExperiment = tmp(12147).CallTransferExperiment;
      const obj2 = { location: CallTransferManager_str };
      enabled = CallTransferExperiment.getConfig(obj2, tmp(12147).NO_EXPOSURE).enabled;
    }
    if (enabled) {
      const askedDeviceInfoSessionIds = this.askedDeviceInfoSessionIds;
      const self = this;
      if (!askedDeviceInfoSessionIds.has(otherDeviceCall.sessionId)) {
        const askedDeviceInfoSessionIds2 = self.askedDeviceInfoSessionIds;
        askedDeviceInfoSessionIds2.add(otherDeviceCall.sessionId);
        const tmpResult = CallTransferActionCreators;
        const result = tmpResult.queryRemoteDeviceInfo(otherDeviceCall.sessionId);
      }
    }
  }
  clearWatchedStreamCarry() {
    this.watchedStreamCarry = null;
    const watchedStreamCarryTimeout = this.watchedStreamCarryTimeout;
    watchedStreamCarryTimeout.stop();
  }
  maybeWatchCarriedStream() {
    const self = this;
    const watchedStreamCarry = this.watchedStreamCarry;
    let streamKey1;
    if (watchedStreamCarry != null) {
      streamKey1 = watchedStreamCarry.streamKey;
    }
    if (null != streamKey1) {
      const obj3 = RTCConnectionStore;
      if (RTCConnectionStore.getChannelId() === watchedStreamCarry.channelId) {
        if (obj3.getState() === map1.RTC_CONNECTED) {
          const streamKey = watchedStreamCarry.streamKey;
          const result = self.clearWatchedStreamCarry();
          const obj4 = StreamKeyUtils;
          const decodeStreamKeyResult = obj4.decodeStreamKey(streamKey);
          const streamForUser = ApplicationStreamingStore.getStreamForUser(decodeStreamKeyResult.ownerId, decodeStreamKeyResult.guildId);
          let tmp2 = null != streamForUser;
          const obj5 = ApplicationStreamingStore;
          if (tmp2) {
            const tmp6Result = StreamKeyUtils;
            tmp2 = tmp6Result.encodeStreamKey(streamForUser) === streamKey;
          }
          if (tmp2) {
            tmp2 = null == obj5.getActiveStreamForStreamKey(streamKey);
          }
          if (tmp2) {
            const tmp6Result2 = StreamActionCreators;
            tmp6Result2.watchStream(streamForUser);
          }
        }
      }
    }
  }
}
const prototype = CallTransferManager.prototype;
const callTransferManager = new CallTransferManager();
let result = size.fileFinishedImporting("modules/call_transfer/CallTransferManager.tsx");

export default callTransferManager;
