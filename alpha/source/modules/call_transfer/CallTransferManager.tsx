// Module ID: 20272
// Function ID: 20273
// Name: CallTransferManager
// Dependencies: [5, 5397, 5785, 502, 5413, 1071, 5415, 3, 5786, 7580, 5047, 15559, 18722, 18716, 11650, 11649, 11951, 2]

// Module 20272 (CallTransferManager)
import LoggerDefault from "Logger" /* 3 */;
import Timers from "Timers" /* 5047 */;
import Constants2 from "Constants" /* 5415 */;
import StreamKeyUtils from "StreamKeyUtils" /* 5786 */;
import CallTransferSession from "CallTransferSession" /* 11650 */;
import StreamActionCreators from "StreamActionCreators" /* 11951 */;
import CallTransferActionCreators from "CallTransferActionCreators" /* 18722 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5397 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5785 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5413 */;
import Constants from "Constants" /* 1071 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7580 */;
import size from "module_2" /* 2 */;

let c5, c6, c7;

let metroImportAll;
let metroImportDefault;
({ ApplicationStreamStates: metroImportDefault, RTCConnectionStates: metroImportAll } = Constants);
const MediaEngineContextTypes = Constants2.MediaEngineContextTypes;
const CallTransferManager_str = "CallTransferManager";
const tmp3 = new LoggerDefault("CallTransferManager");
let closure_11 = tmp3;
class CallTransferManager extends AutomaticLifecycleManager {
  constructor() {
    const f138111 = async (arg0, value) => {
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
    let obj = { POST_CONNECTION_OPEN, VOICE_STATE_UPDATES: POST_CONNECTION_OPEN, PASSIVE_UPDATE_V2: POST_CONNECTION_OPEN, REMOTE_COMMAND_RECEIVED: POST_CONNECTION_OPEN, CALL_TRANSFER_WATCHED_STREAM_REQUESTED: POST_CONNECTION_OPEN, RTC_CONNECTION_STATE: POST_CONNECTION_OPEN };
    const f121541 = () => {
      const askedDeviceInfoSessionIds = f121541.askedDeviceInfoSessionIds;
      askedDeviceInfoSessionIds.clear();
      f121541.queryOtherDeviceInfo();
    };
    new Set();
    _asyncToGenerator(f138111);
    const f121542 = (arg0) => f121542.handleVoiceStateUpdates(arg0);
    _asyncToGenerator(f138111);
    const f121543 = (arg0) => f121543.handleVoiceStateUpdates(arg0);
    _asyncToGenerator(f138111);
    const f121544 = (payload) => f121544.handleRemoteCommandReceived(payload);
    _asyncToGenerator(f138111);
    const f121545 = (sessionId) => f121545.handleWatchedStreamRequested(sessionId);
    _asyncToGenerator(f138111);
    const f121546 = (arg0) => f121546.handleRTCConnectionState(arg0);
    _asyncToGenerator(f138111);
    applyArgumentsResult.actions = obj;
    let closure_0 = _asyncToGenerator(async (arg0, value) => {
      let closure_1;
      let closure_3;
      let closure_4;
      let closure_5;
      let obj4;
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
            const obj = closure_2_0(closure_2_1[8]);
            return obj.encodeStreamKey(item) === closure_1;
          });
          const encodeStreamKey = id2(selectedParticipantId2[8]).encodeStreamKey;
          id2(selectedParticipantId2[8]);
          if (found1 == null) {
            found1 = found[0];
          }
          return encodeStreamKey(found1);
        }
      }
      closure_0 = arg0;
      if (c7 === 2) {
        c7 = 3;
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
        try {
          let payload;
          let from_session_id;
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
              const obj3 = { value, done: true };
              return obj3;
            } else {
              const selectedParticipantId = tmp4;
              let allActiveStreams = tmp;
              payload = closure_0.payload;
              from_session_id = undefined;
              watchedStreamCarry = undefined;
              stream_key = undefined;
              c6 = 1;
              c7 = 1;
              return { value: "formatToPlainString", done: null };
            }
          } else {
            let sendRemoteDeviceInfo;
            if (1 === tmp4) {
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
                if (closure_0(applyArgumentsResult[11]).CallTransferCommandTypes.WATCHED_STREAM_QUERY === type) {
                  const obj6 = closure_0(applyArgumentsResult[12]);
                  const result = obj6.sendRemoteWatchedStream(from_session_id, findWatchedStreamKey());
                  c7 = 3;
                  const obj7 = { value: undefined, done: true };
                  return obj7;
                } else if (closure_0(applyArgumentsResult[11]).CallTransferCommandTypes.DEVICE_INFO_QUERY === type) {
                  const tmp24 = closure_0(applyArgumentsResult[12]);
                  const id = tmp24;
                  sendRemoteDeviceInfo = tmp24.sendRemoteDeviceInfo;
                  applyArgumentsResult = from_session_id;
                  c6 = 2;
                  c7 = 1;
                  const obj8 = { value: obj4.getLocalTransferDeviceInfo(), done: false };
                  obj4 = closure_0(applyArgumentsResult[13]);
                  return obj8;
                } else {
                  if (closure_0(applyArgumentsResult[11]).CallTransferCommandTypes.WATCHED_STREAM_STATE === type) {
                    watchedStreamCarry = closure_131_1.watchedStreamCarry;
                    stream_key = payload.stream_key;
                    if (null != watchedStreamCarry) {
                      if (watchedStreamCarry.sessionId === from_session_id) {
                        if (typeof stream_key !== "string") {
                          const result1 = closure_131_1.clearWatchedStreamCarry();
                          c7 = 3;
                          const obj9 = { value: undefined, done: true };
                          return obj9;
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
            } else if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              const obj10 = { value, done: true };
              return obj10;
            } else {
              sendRemoteDeviceInfo(applyArgumentsResult, value);
              c7 = 3;
              let obj = { value: undefined, done: true };
              return obj;
            }
          }
        } catch (tmp35) {
          c7 = 3;
          throw tmp35;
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
      const CallTransferExperiment = tmp(11649).CallTransferExperiment;
      const obj2 = { location: CallTransferManager_str };
      enabled = CallTransferExperiment.getConfig(obj2, tmp(11649).NO_EXPOSURE).enabled;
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
        if (obj3.getState() === metroImportAll.RTC_CONNECTED) {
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
