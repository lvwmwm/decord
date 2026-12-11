// Module ID: 20351
// Function ID: 20352
// Name: CallTransferManager
// Dependencies: [5, 5435, 5822, 502, 2137, 5451, 1071, 5453, 3, 11699, 504, 5602, 5823, 7619, 5085, 15620, 18793, 18787, 6074, 11700, 12007, 2]

// Module 20351 (CallTransferManager)
import LoggerDefault from "Logger" /* 3 */;
import Timers from "Timers" /* 5085 */;
import Constants2 from "Constants" /* 5453 */;
import StreamKeyUtils from "StreamKeyUtils" /* 5823 */;
import CallTransferExperiment2 from "CallTransferExperiment" /* 11699 */;
import CallTransferSession from "CallTransferSession" /* 11700 */;
import StreamActionCreators from "StreamActionCreators" /* 12007 */;
import CallTransferActionCreators from "CallTransferActionCreators" /* 18793 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5435 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5822 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import MediaEngineStore from "MediaEngineStore" /* 2137 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5451 */;
import Constants from "Constants" /* 1071 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7619 */;
import size from "module_2" /* 2 */;

let c5, c6, c7;

let c10;
let c9;
function isRemoteControlsEnabled() {
  const CallTransferExperiment = CallTransferExperiment2.CallTransferExperiment;
  const obj = { location: CallTransferManager_str };
  return CallTransferExperiment.getConfig(obj, CallTransferExperiment2.NO_EXPOSURE).remoteControls;
}
({ ApplicationStreamStates: c9, RTCConnectionStates: c10 } = Constants);
const MediaEngineContextTypes = Constants2.MediaEngineContextTypes;
const CallTransferManager_str = "CallTransferManager";
const tmp3 = new LoggerDefault("CallTransferManager");
let closure_13 = tmp3;
class CallTransferManager extends AutomaticLifecycleManager {
  constructor() {
    const f138599 = async (arg0, value) => {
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
          return { value: "IconComponent", done: "IconComponent" };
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
            return { value: "IconComponent", done: "IconComponent" };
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
    let obj = { POST_CONNECTION_OPEN, VOICE_STATE_UPDATES: POST_CONNECTION_OPEN, PASSIVE_UPDATE_V2: POST_CONNECTION_OPEN, REMOTE_COMMAND_RECEIVED: POST_CONNECTION_OPEN, CALL_TRANSFER_WATCHED_STREAM_REQUESTED: POST_CONNECTION_OPEN, RTC_CONNECTION_STATE: POST_CONNECTION_OPEN };
    const f121970 = () => {
      const askedDeviceInfoSessionIds = f121970.askedDeviceInfoSessionIds;
      askedDeviceInfoSessionIds.clear();
      f121970.queryOtherDeviceInfo();
    };
    new Set();
    _asyncToGenerator(f138599);
    const f121971 = (arg0) => f121971.handleVoiceStateUpdates(arg0);
    _asyncToGenerator(f138599);
    const f121972 = (arg0) => f121972.handleVoiceStateUpdates(arg0);
    _asyncToGenerator(f138599);
    const f121973 = (payload) => f121973.handleRemoteCommandReceived(payload);
    _asyncToGenerator(f138599);
    const f121974 = (sessionId) => f121974.handleWatchedStreamRequested(sessionId);
    _asyncToGenerator(f138599);
    const f121975 = (arg0) => f121975.handleRTCConnectionState(arg0);
    _asyncToGenerator(f138599);
    applyArgumentsResult.actions = obj;
    let closure_0 = _asyncToGenerator(async (arg0, value) => {
      let closure_4;
      let closure_5;
      let obj6;
      let sendRemoteDeviceInfo;
      let tmp;
      function findWatchedStreamKey() {
        const id2 = id.getId();
        allActiveStreams = allActiveStreams.getAllActiveStreams();
        const found = allActiveStreams.filter((ownerId) => ownerId.ownerId !== closure_0 && ownerId.state !== constants.ENDED && ownerId.state !== constants.FAILED);
        if (0 === found.length) {
          return null;
        } else {
          const selectedParticipantId2 = selectedParticipantId.getSelectedParticipantId(found[0].channelId);
          let found1 = found.find((item) => {
            const obj = closure_2_0(sendRemoteDeviceInfo[12]);
            return obj.encodeStreamKey(item) === closure_1;
          });
          const encodeStreamKey = id2(closure_2[12]).encodeStreamKey;
          id2(closure_2[12]);
          if (found1 == null) {
            found1 = found[0];
          }
          return encodeStreamKey(found1);
        }
      }
      function applyRemoteVoiceState(self_mute, self_deaf) {
        closure_0 = self_mute;
        closure_1 = self_deaf;
        const Emitter = closure_1(closure_2[10]).Emitter;
        Emitter.batched(() => {
          let tmp = self_deaf;
          const obj = selfDeaf;
          if (self_deaf !== selfDeaf.isSelfDeaf()) {
            const obj3 = { syncRemote: false, location: _location };
            const obj2 = closure_2_1(sendRemoteDeviceInfo[11]);
            obj2.toggleSelfDeaf(obj3);
          }
          if (!tmp) {
            tmp = self_mute === obj.getSettings().mute;
          }
          if (!tmp) {
            const obj4 = closure_2_1(sendRemoteDeviceInfo[11]);
            obj4.setSelfMute(constants2.DEFAULT, self_mute);
          }
        });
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
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let payload;
          let from_session_id;
          let self_mute;
          let self_deaf;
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
              let obj3 = { value, done: true };
              return obj3;
            } else {
              let closure_3 = tmp4;
              const selectedParticipantId = tmp;
              payload = closure_0.payload;
              from_session_id = undefined;
              self_mute = undefined;
              self_deaf = undefined;
              watchedStreamCarry = undefined;
              stream_key = undefined;
              c6 = 1;
              c7 = 1;
              return { value: "format", done: null };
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
              if (closure_0(sendRemoteDeviceInfo[15]).CallTransferCommandTypes.WATCHED_STREAM_QUERY === type) {
                const obj8 = closure_0(sendRemoteDeviceInfo[16]);
                const result = obj8.sendRemoteWatchedStream(from_session_id, findWatchedStreamKey());
                c7 = 3;
                const obj7 = { value: undefined, done: true };
                return obj7;
              } else if (closure_0(sendRemoteDeviceInfo[15]).CallTransferCommandTypes.DEVICE_INFO_QUERY === type) {
                const tmp46 = closure_0(sendRemoteDeviceInfo[16]);
                let allActiveStreams = tmp46;
                sendRemoteDeviceInfo = tmp46.sendRemoteDeviceInfo;
                applyArgumentsResult = from_session_id;
                c6 = 2;
                c7 = 1;
                const obj9 = { value: obj6.getLocalTransferDeviceInfo(), done: false };
                obj6 = closure_0(sendRemoteDeviceInfo[17]);
                return obj9;
              } else if (closure_0(sendRemoteDeviceInfo[15]).CallTransferCommandTypes.VOICE_STATE_UPDATE === type) {
                self_mute = payload.self_mute;
                self_deaf = payload.self_deaf;
                if (typeof self_mute === "boolean") {
                  if (typeof self_deaf === "boolean") {
                    if (closure_1_14()) {
                      if (null != closure_1_8.getChannelId()) {
                        applyRemoteVoiceState(self_mute, self_deaf);
                        c7 = 3;
                        return { value: "IconComponent", done: "IconComponent" };
                      }
                    }
                    c7 = 3;
                    return { value: "IconComponent", done: "IconComponent" };
                  }
                }
                c7 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              } else if (closure_0(sendRemoteDeviceInfo[15]).CallTransferCommandTypes.DISCONNECT === type) {
                if (closure_1_14()) {
                  if (null != closure_1_8.getChannelId()) {
                    let obj4 = applyArgumentsResult(sendRemoteDeviceInfo[18]);
                    obj4.disconnect();
                    c7 = 3;
                    const obj10 = { value: undefined, done: true };
                    return obj10;
                  }
                }
                c7 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              } else {
                if (closure_0(sendRemoteDeviceInfo[15]).CallTransferCommandTypes.WATCHED_STREAM_STATE === type) {
                  watchedStreamCarry = closure_131_1.watchedStreamCarry;
                  stream_key = payload.stream_key;
                  if (null != watchedStreamCarry) {
                    if (watchedStreamCarry.sessionId === from_session_id) {
                      if (typeof stream_key !== "string") {
                        const result1 = closure_131_1.clearWatchedStreamCarry();
                        c7 = 3;
                        const obj11 = { value: undefined, done: true };
                        return obj11;
                      } else {
                        watchedStreamCarry.streamKey = stream_key;
                        const result2 = closure_131_1.maybeWatchCarriedStream();
                      }
                    }
                  }
                  c7 = 3;
                  return { value: "IconComponent", done: "IconComponent" };
                }
                c7 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj12 = { value, done: true };
            return obj12;
          } else {
            const tmp10 = sendRemoteDeviceInfo(applyArgumentsResult, value, closure_1_14());
            c7 = 3;
            let obj = { value: undefined, done: true };
            return obj;
          }
        } catch (tmp57) {
          c7 = 3;
          throw tmp57;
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
      const CallTransferExperiment = tmp(11699).CallTransferExperiment;
      const obj2 = { location: CallTransferManager_str };
      enabled = CallTransferExperiment.getConfig(obj2, tmp(11699).NO_EXPOSURE).enabled;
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
        if (obj3.getState() === constants.RTC_CONNECTED) {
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
