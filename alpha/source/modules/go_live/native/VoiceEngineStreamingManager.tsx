// Module ID: 15537
// Function ID: 15538
// Name: VoiceEngineStreamingManager
// Dependencies: [5, 5822, 5091, 5145, 1071, 3, 5085, 5066, 572, 1287, 15538, 2127, 2139, 38, 1113, 12007, 5805, 5823, 1500, 1381, 12298, 13399, 2]

// Module 15537 (VoiceEngineStreamingManager)
import LoggerDefault from "Logger" /* 3 */;
import _modDef38 from "module_38" /* 38 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import intl2 from "intl" /* 1113 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import useWindowDimensions from "useWindowDimensions" /* 1500 */;
import inject from "inject" /* 2139 */;
import UserSettings from "UserSettings" /* 5066 */;
import Timers from "Timers" /* 5085 */;
import StreamKeyUtils from "StreamKeyUtils" /* 5823 */;
import StreamActionCreators from "StreamActionCreators" /* 12007 */;
import PushNotificationDefault from "PushNotification" /* 13399 */;
import AndroidStopAndPauseVideoExperimentDefault from "AndroidStopAndPauseVideoExperiment" /* 15538 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5822 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5145 */;
import Constants from "Constants" /* 1071 */;
import LifecycleManager from "LifecycleManager" /* 2127 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let allActiveStreams, c6, c7, channel, closure_4, streamKey, voiceEngine;

let c10;
let c9;
let metroImportAll;
let metroImportDefault;
let tmp2;
const useScreenshareUtils = tmp2(12298);
function handleThumbnailUpload() {
  return obj(...arguments);
}
let obj = function _handleThumbnailUpload() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0;
    let obj6;
    streamKey = arg0;
    let closure_1 = value;
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c5;
      try {
        let closure_2;
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_3 = tmp;
            closure_2 = tmp4;
            const DisableStreamPreviews = UserSettings.DisableStreamPreviews;
            const tmp29 = closure_1;
            const tmp30 = require;
            if (!DisableStreamPreviews.getSetting()) {
              timeout.stop();
              const _HermesInternal = HermesInternal;
              const combined = "" + metroImportDefault + tmp29;
              const obj5 = { type: "STREAM_PREVIEW_FETCH_SUCCESS", streamKey, previewURL: combined };
              obj2 = DispatcherDefault;
              obj2.dispatch(obj5);
              c5 = 1;
              const HTTP = tmp30(tmp31[9]).HTTP;
              const request = { url: metroImportAll.STREAM_PREVIEW(streamKey), body: obj6, oldFormErrors: true, rejectWithError: false };
              const post = HTTP.post;
              obj6 = { thumbnail: combined };
              c6 = 2;
              c7 = 1;
              const obj7 = { value: post(request), done: false };
              return obj7;
            }
          }
        } else if (1 === c6) {
          c5 = 0;
          closure_2 = closure_4;
          closure_131_11.error("Failed to post stream preview", closure_2);
          closure_131_12.start(60000, () => closure_2_15(closure_1_0, closure_1_1));
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          c7 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          c5 = 0;
        }
        c7 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp21) {
        closure_4 = tmp21;
        if (0 === c5) {
          c7 = 3;
          throw tmp21;
        } else {
          c6 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
({ Base64JPEGPrefix: metroImportDefault, Endpoints: metroImportAll, NOOP_NULL: c9, IOS_BUNDLE_ID: c10 } = Constants);
let obj2 = new LoggerDefault("VoiceEngineStreamingManager");
obj2.enableNativeLogger(true);
const timeout = new Timers.Timeout();
const timeout1 = new Timers.Timeout();
let closure_14 = [];
const voiceChannelId = SelectedChannelStore.getVoiceChannelId();
class VoiceEngineStreamingManager extends LifecycleManager {
  #e;
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    if (_e in applyArgumentsResult) {
      throw new TypeError("Cannot initialize private field twice.");
    } else {
      applyArgumentsResult[(channelId) => {
        channelId = channelId.channelId;
        if (channelId !== channelId) {
          obj = closure_17;
          if (closure_17 != null) {
            obj.stopBroadcast();
          }
          allActiveStreams = allActiveStreams.getAllActiveStreams();
          const item = allActiveStreams.forEach((channelId) => {
            if (channelId.channelId !== channelId) {
              obj = StreamKeyUtils;
              const encodeStreamKeyResult = obj.encodeStreamKey(channelId);
              obj2 = StreamActionCreators;
              obj2.stopStream(encodeStreamKeyResult, false);
            }
          });
        }
      }] = tmp3;
      return applyArgumentsResult;
    }
  }
  _initialize() {
    let voiceChannelId;
    obj = inject;
    voiceEngine = obj.getVoiceEngine();
    let result = voiceEngine.setBroadcastRequestCallback(() => {
      let currentUserActiveStream;
      logger.log("Broadcast Requested");
      closure_1(closure_2[13])(null != closure_17, "Voice Engine should be initialized in callback");
      closure_14 = [];
      channel = channel.getChannel(voiceChannelId.getVoiceChannelId());
      if (null != channel) {
        const guildId = channel.getGuildId();
        obj2 = currentUserActiveStream(closure_2[15]);
        obj2.startStream(guildId, channel.id, { sourceId: "screen:0" });
        const tmp9 = currentUserActiveStream;
        currentUserActiveStream = authStore.getCurrentUserActiveStream();
        if (null != currentUserActiveStream) {
          const selectParticipant = tmp2(closure_2[16]).selectParticipant;
          const id = channel.id;
          closure_1(closure_2[16]);
          const tmp9Result = tmp9(closure_2[17]);
          const participant = selectParticipant(id, tmp9Result.encodeStreamKey(currentUserActiveStream));
          if ("android" === closure_17.platform) {
            closure_13.start(15000, () => {
              _modDef38(null != voiceEngine, "Voice Engine should be initialized in callback");
              obj = useWindowDimensions;
              size = obj.getWindowDimensions();
              const bound = Math.min(512 / size.width, 288 / size.height);
              const result = voiceEngine.setBroadcastThumbnailCallback(size.width * bound, size.height * bound, 300, (arg0) => {
                logger.log("Broadcast thumbnail of size:", arg0.length);
                obj = currentUserActiveStream(closure_2_2[17]);
                closure_2_15(obj.encodeStreamKey(closure_1_0), arg0);
              });
            });
          }
        }
      } else {
        const stopBroadcastWithError = closure_17.stopBroadcastWithError;
        const intl = currentUserActiveStream(tmp3[14]).intl;
        let result = stopBroadcastWithError(-1, intl.string(currentUserActiveStream(tmp3[14]).t["6eKUyf"]));
      }
    });
    const result1 = voiceEngine.setBroadcastFinishedCallback(() => {
      logger.log("Broadcast Finished");
      obj = PlatformUtils;
      if (obj.isAndroid()) {
        obj2 = AndroidStopAndPauseVideoExperimentDefault;
        const tmp4 = importDefault;
        if (obj2.getConfig({ location: "VoiceEngineStreamingManager" }).enabled) {
          tmp4(dependencyMap[13])(null != voiceEngine, "Voice Engine should be initialized in callback");
          voiceEngine.stopBroadcast();
        }
      }
      timeout.stop();
      timeout1.stop();
      const tmp2Result = useScreenshareUtils;
      const result = tmp2Result.handleCloseScreenshare();
    });
    const result2 = voiceEngine.setBroadcastAnnotatedCallback((arg0) => {
      logger.log("Broadcast Annotated:", arg0);
      if (arg0 !== closure_1_10) {
        const index = closure_1_14.indexOf(arg0, 0);
        if (index > -1) {
          closure_1_14.splice(index, 1);
        }
        closure_1_14.push(arg0);
      }
    });
    const result3 = voiceEngine.setBroadcastVisibilityChangedCallback((arg0) => {
      logger.log("Broadcast Visibility Changed:", arg0);
      obj = AndroidStopAndPauseVideoExperimentDefault;
      const tmp2 = dependencyMap;
      if (obj.getConfig({ location: "VoiceEngineStreamingManager" }).enabled) {
        const currentUserActiveStream = authStore.getCurrentUserActiveStream();
        if (null != currentUserActiveStream) {
          obj2 = require("StreamActionCreators");
          obj2.setStreamPaused(currentUserActiveStream, !arg0);
        }
      }
    });
    const result4 = voiceEngine.setBroadcastBlockedCallback(() => {
      let intl;
      logger.log("Broadcast Blocked");
      obj = { alertBody: intl.string(intl2.t.iYQlwv) };
      const presentLocalNotification = PushNotificationDefault.presentLocalNotification;
      PushNotificationDefault;
      intl = intl2.intl;
      const result = presentLocalNotification(obj);
    });
    const obj3 = DispatcherDefault;
    const subscription = obj3.subscribe("VOICE_CHANNEL_SELECT", this.#e);
  }
  _terminate() {
    obj = inject;
    voiceEngine = obj.getVoiceEngine();
    if (null != voiceEngine) {
      const result = voiceEngine.setBroadcastRequestCallback(React4);
      const result1 = voiceEngine.setBroadcastFinishedCallback(React4);
      const result2 = voiceEngine.setBroadcastAnnotatedCallback(React4);
      const result3 = voiceEngine.setBroadcastBlockedCallback(React4);
      const result4 = voiceEngine.setBroadcastVisibilityChangedCallback(React4);
    }
    timeout.stop();
    timeout1.stop();
    const obj3 = DispatcherDefault;
    obj3.unsubscribe("VOICE_CHANNEL_SELECT", this.#e);
  }
  getApplicationNames() {
    return closure_14;
  }
}
const prototype = VoiceEngineStreamingManager.prototype;
const voiceEngineStreamingManager = new VoiceEngineStreamingManager();
let size = size_mod;
let result = size.fileFinishedImporting("modules/go_live/native/VoiceEngineStreamingManager.tsx");

export default voiceEngineStreamingManager;
