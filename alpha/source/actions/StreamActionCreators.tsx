// Module ID: 12007
// Function ID: 12008
// Name: StreamActionCreators
// Dependencies: [5, 5445, 12008, 12009, 5641, 5822, 502, 5091, 5113, 5145, 5447, 1071, 5819, 572, 5823, 38, 5849, 12010, 5805, 12036, 1287, 1088, 5914, 1266, 5640, 6074, 8012, 8014, 2]
// Exports: changeStreamRegion, closeStream, fetchStreamPreview, joinPrivateChannelAndWatchStream, notifyStreamStart, setLayout, setStreamPaused, startStream, stopOwnStream, stopStream, toggleSelfStreamHidden, updateStreamSettings, watchStreamAndTransitionToStream

// Module 12007 (StreamActionCreators)
import _modDef38 from "module_38" /* 38 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import HTTPUtils from "HTTPUtils" /* 1287 */;
import StreamQualityUtils from "StreamQualityUtils" /* 5640 */;
import Constants2 from "Constants" /* 5819 */;
import StreamKeyUtils from "StreamKeyUtils" /* 5823 */;
import ChannelUtils from "ChannelUtils" /* 5849 */;
import TrackedHTTPUtilsDefault from "TrackedHTTPUtils" /* 5914 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6074 */;
import ChannelActionCreatorsDefault from "ChannelActionCreators" /* 8012 */;
import CallActionCreatorsDefault from "CallActionCreators" /* 8014 */;
import transitionToStreamDefault from "transitionToStream" /* 12036 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import GameConsoleStore from "GameConsoleStore" /* 5445 */;
import PopoutWindowStore from "PopoutWindowStore" /* 12008 */;
import ApplicationStreamPreviewStore from "ApplicationStreamPreviewStore" /* 12009 */;
import ApplicationStreamingSettingsStore from "ApplicationStreamingSettingsStore" /* 5641 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5822 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import GuildStore from "GuildStore" /* 5113 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5145 */;
import VoiceStateStore from "VoiceStateStore" /* 5447 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c1, c2, closure_4, closure_5, importDefault;

let closure_14;
let closure_15;
let closure_16;
function watchStream(streamForUser, forceMultiple) {
  let analyticsLocations;
  let channelId;
  let guildId;
  let id;
  if (null == GameConsoleStore.getRemoteSessionId()) {
    ({ guildId, channelId } = streamForUser);
    if (null == guildId) {
      const obj2 = StreamKeyUtils;
      const encodeStreamKeyResult = obj2.encodeStreamKey(streamForUser);
      forceMultiple = undefined;
      const tmp12 = require;
      if (forceMultiple != null) {
        forceMultiple = forceMultiple.forceMultiple;
      }
      if (!forceMultiple) {
        const allActiveStreamsForChannel = ApplicationStreamingStore.getAllActiveStreamsForChannel(channelId);
        forceMultiple = allActiveStreamsForChannel.filter((ownerId) => ownerId.ownerId !== id.getId()).length >= MAX_VALUE;
      }
      const obj3 = { type: "STREAM_WATCH", streamKey: encodeStreamKeyResult, allowMultiple: forceMultiple, analyticsLocations };
      analyticsLocations = undefined;
      const dispatch = DispatcherDefault.dispatch;
      DispatcherDefault;
      const tmp18 = importDefault;
      if (forceMultiple != null) {
        analyticsLocations = forceMultiple.analyticsLocations;
      }
      dispatch(obj3);
      if (null != guildId) {
        const tmp12Result = tmp12(12010);
        const result = tmp12Result.maybeSetGuildRoomVideoOverlay(true, guildId, channelId);
      }
      let forceFocus;
      if (forceMultiple != null) {
        forceFocus = forceMultiple.forceFocus;
      }
      let tmp24 = true !== forceFocus;
      if (tmp24) {
        if (!forceMultiple) {
          let noFocus;
          if (forceMultiple != null) {
            noFocus = forceMultiple.noFocus;
          }
          forceMultiple = noFocus;
        }
        tmp24 = forceMultiple;
      }
      if (!tmp24) {
        const tmp18Result = tmp18(5805);
        const participant = tmp18Result.selectParticipant(streamForUser.channelId, encodeStreamKeyResult);
      }
    } else {
      const channel = ChannelStore.getChannel(channelId);
      _modDef38(null != channel, "Cannot join a null voice channel");
      let isChannelFullResult = !VoiceStateStore.isInChannel(channelId);
      VoiceStateStore.isInChannel(channelId);
      const tmp6 = VoiceStateStore;
      if (isChannelFullResult) {
        obj = ChannelUtils;
        isChannelFullResult = obj.isChannelFull(channel, tmp6, GuildStore);
      }
    }
  }
}
let obj = function _fetchStreamPreview() {
  obj = _asyncToGenerator(async (streamKey, arg1, retryAfter) => {
    let guildId;
    let body = arg1;
    let c7 = 0;
    let c8 = 0;
    let c6 = 0;
    return (async (arg0, value, arg2) => {
      let obj8;
      let tmp28Result;
      if (c8 === 2) {
        c8 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let streamKey;
          c8 = 2;
          if (0 === c7) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              return { value, done: true };
            } else {
              closure_4 = tmp;
              closure_3 = tmp4;
              streamKey = undefined;
              body = undefined;
              retryAfter = undefined;
              const tmp49 = body;
              const tmp50 = retryAfter;
              if (ApplicationStreamPreviewStore.shouldFetchPreview(guildId, body, retryAfter)) {
                let CALL;
                const encodeStreamKey = require("StreamKeyUtils").encodeStreamKey;
                require("StreamKeyUtils");
                if (null != guildId) {
                  CALL = constants.GUILD;
                } else {
                  CALL = constants.CALL;
                }
                const obj5 = { streamType: CALL, guildId, channelId: tmp49, ownerId: tmp50 };
                const encodeStreamKeyResult = encodeStreamKey(obj5);
                streamKey = encodeStreamKeyResult;
                const obj6 = { type: "STREAM_PREVIEW_FETCH_START", streamKey: encodeStreamKeyResult };
                const obj7 = DispatcherDefault;
                obj7.dispatch(obj6);
                c6 = 1;
                const HTTP = tmp28(dependencyMap[20]).HTTP;
                const request = { url: closure_2_14.STREAM_PREVIEW(encodeStreamKeyResult), query: obj8, oldFormErrors: true, rejectWithError: tmp28Result.rejectWithMigratedError() };
                const get = HTTP.get;
                const _Date = Date;
                obj8 = { version: Date.now() };
                c7 = 2;
                c8 = 1;
                tmp28Result = require("HTTPUtils");
                const obj9 = { value: get(request), done: false };
                return obj9;
              }
            }
          } else if (1 === c7) {
            c6 = 0;
            closure_3 = closure_5;
            if (429 === closure_3.status) {
              retryAfter = closure_3.body.retry_after * closure_132_1(closure_132_2[21]).Millis.SECOND;
            }
            const obj10 = { type: "STREAM_PREVIEW_FETCH_FAIL", streamKey, retryAfter };
            const obj4 = closure_132_1(closure_132_2[13]);
            obj4.dispatch(obj10);
          } else if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 0;
            c8 = 3;
            return { value, done: true };
          } else {
            body = value;
            const obj12 = { type: "STREAM_PREVIEW_FETCH_SUCCESS", streamKey, previewURL: body.body.url };
            obj = closure_132_1(closure_132_2[13]);
            obj.dispatch(obj12);
            c6 = 0;
          }
          c8 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp40) {
          closure_5 = tmp40;
          if (0 === c6) {
            c8 = 3;
            throw tmp40;
          } else {
            c7 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _notifyStreamStart() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj5;
    let closure_0 = arg0;
    if (c1 === 2) {
      c1 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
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
        c1 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c1 = 3;
            throw value;
          } else if (arg0 === 2) {
            c1 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            c4 = 1;
            const obj4 = { url: gesture.STREAM_NOTIFY(closure_0), oldFormErrors: true, trackedActionData: obj5, rejectWithError: true };
            const post = TrackedHTTPUtilsDefault.post;
            obj5 = { event: require("discord_common/AnalyticsUtils").NetworkActionNames.STREAM_NOTIFY };
            c2 = 2;
            c1 = 1;
            const obj6 = { value: post(obj4), done: false };
            return obj6;
          }
        } else {
          if (1 === tmp3) {
            c4 = 0;
          } else if (arg0 === 1) {
            c1 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c1 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c4 = 0;
          }
          c1 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp5) {
        let closure_3 = tmp5;
        if (0 === c4) {
          c1 = 3;
          throw tmp5;
        } else {
          c2 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
({ Endpoints: closure_14, AppContext: closure_15, PopoutWindowKeys: closure_16 } = Constants);
const StreamTypes = Constants2.StreamTypes;
let result = size.fileFinishedImporting("actions/StreamActionCreators.tsx");

export function startStream(guildId, channelId, arg2) {
  let CALL;
  const dispatch = DispatcherDefault.dispatch;
  DispatcherDefault;
  if (null != guildId) {
    CALL = StreamTypes.GUILD;
  } else {
    CALL = StreamTypes.CALL;
  }
  obj = { type: "STREAM_START", streamType: CALL, guildId, channelId, appContext: constants.APP };
  const merged = Object.assign(arg2);
  dispatch(obj);
}
export function setStreamPaused(currentUserActiveStream, paused) {
  obj = StreamKeyUtils;
  const encodeStreamKeyResult = obj.encodeStreamKey(currentUserActiveStream);
  const obj2 = DispatcherDefault;
  const obj3 = { type: "STREAM_SET_PAUSED", streamKey: encodeStreamKeyResult, paused };
  obj2.dispatch(obj3);
}
export { watchStream };
export function toggleSelfStreamHidden(channelId, selfStreamHidden) {
  obj = DispatcherDefault;
  const obj2 = { type: "STREAM_UPDATE_SELF_HIDDEN", channelId, selfStreamHidden };
  obj.dispatch(obj2);
}
export function watchStreamAndTransitionToStream(stream, forceMultiple) {
  const channelId = stream.channelId;
  if (null == stream.guildId) {
    watchStream(stream, forceMultiple);
    const windowOpen = PopoutWindowStore.getWindowOpen(constants2.CHANNEL_CALL_POPOUT) && SelectedChannelStore.getVoiceChannelId() === channelId;
    if (!windowOpen) {
      transitionToStreamDefault(stream);
    }
  } else {
    const channel = ChannelStore.getChannel(channelId);
    _modDef38(null != channel, "Cannot join a null voice channel");
    let isChannelFullResult = !VoiceStateStore.isInChannel(channelId);
    VoiceStateStore.isInChannel(channelId);
    const tmp6 = VoiceStateStore;
    if (isChannelFullResult) {
      obj = ChannelUtils;
      isChannelFullResult = obj.isChannelFull(channel, tmp6, GuildStore);
    }
  }
}
export function stopStream(streamKey) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = true;
  }
  let flag2 = arg2;
  if (arg2 === undefined) {
    flag2 = true;
  }
  if (flag2) {
    if (flag === undefined) {
      flag = true;
    }
    const obj2 = { type: "STREAM_CLOSE", streamKey, canShowFeedback: flag };
    obj = DispatcherDefault;
    obj.dispatch(obj2);
  }
  const obj3 = DispatcherDefault;
  const obj4 = { type: "STREAM_STOP", streamKey, appContext: constants.APP };
  obj3.dispatch(obj4);
}
export function closeStream(encodeStreamKeyResult1, arg1) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = true;
  }
  obj = DispatcherDefault;
  const obj2 = { type: "STREAM_CLOSE", streamKey: encodeStreamKeyResult1, canShowFeedback: flag };
  obj.dispatch(obj2);
}
export function fetchStreamPreview() {
  return obj(...arguments);
}
export function setLayout(layout) {
  obj = DispatcherDefault;
  const obj2 = { type: "STREAM_LAYOUT_UPDATE", layout };
  obj.dispatch(obj2);
}
export function notifyStreamStart() {
  return obj(...arguments);
}
export function updateStreamSettings(noTrack) {
  if (true !== noTrack.noTrack) {
    const state = ApplicationStreamingSettingsStore.getState();
    let preset = noTrack.preset;
    const trackStreamSettingsUpdate = StreamQualityUtils.trackStreamSettingsUpdate;
    if (preset == null) {
      preset = state.preset;
    }
    let resolution = noTrack.resolution;
    if (resolution == null) {
      resolution = state.resolution;
    }
    let fps = noTrack.frameRate;
    if (fps == null) {
      fps = state.fps;
    }
    let soundshareEnabled = noTrack.soundshareEnabled;
    if (soundshareEnabled == null) {
      soundshareEnabled = state.soundshareEnabled;
    }
    let streamDrawingEnabled = noTrack.streamDrawingEnabled;
    if (streamDrawingEnabled == null) {
      streamDrawingEnabled = state.streamDrawingEnabled;
    }
    const result = trackStreamSettingsUpdate(preset, resolution, fps, soundshareEnabled, streamDrawingEnabled);
  }
  const dispatch = DispatcherDefault.dispatch;
  obj = { type: "STREAM_UPDATE_SETTINGS" };
  DispatcherDefault;
  const merged = Object.assign(noTrack);
  dispatch(obj);
}
export function changeStreamRegion(encodeStreamKeyResult, preferredRegion) {
  const HTTP = HTTPUtils.HTTP;
  const request = { url: gesture.STREAM(encodeStreamKeyResult), body: obj, oldFormErrors: true, rejectWithError: true };
  obj = { region: preferredRegion };
  HTTP.patch(request);
}
export function stopOwnStream(arg0) {
  let flag = arg0;
  if (arg0 === undefined) {
    flag = true;
  }
  const currentUserActiveStream = ApplicationStreamingStore.getCurrentUserActiveStream();
  if (null != currentUserActiveStream) {
    const obj5 = StreamKeyUtils;
    const encodeStreamKeyResult = obj5.encodeStreamKey(currentUserActiveStream);
    if (flag === undefined) {
      flag = true;
    }
    if (flag === undefined) {
      flag = true;
    }
    const obj2 = { type: "STREAM_CLOSE", streamKey: encodeStreamKeyResult, canShowFeedback: flag };
    obj = DispatcherDefault;
    obj.dispatch(obj2);
    const obj4 = { type: "STREAM_STOP", streamKey: encodeStreamKeyResult, appContext: constants.APP };
    const obj3 = DispatcherDefault;
    obj3.dispatch(obj4);
  }
}
export function joinPrivateChannelAndWatchStream(arg0, streamKey) {
  let closure_0;
  let closure_1;
  let inChannel;
  _require = arg0;
  const id = AuthenticationStore.getId();
  obj = require("StreamKeyUtils");
  importDefault = obj.decodeStreamKey(streamKey);
  const voiceChannelId = SelectedChannelStore.getVoiceChannelId();
  const tmp4 = null != voiceChannelId && voiceChannelId !== arg0;
  if (tmp4) {
    let tmp5 = importDefault;
    const obj2 = SelectedChannelActionCreatorsDefault;
    obj2.disconnect();
  }
  const obj3 = ChannelActionCreatorsDefault;
  obj3.addRecipient(arg0, id, undefined, () => {
    obj = CallActionCreatorsDefault;
    const fn = () => {
      const channelId = closure_1_1.channelId;
      if (null == closure_1_1.guildId) {
        watchStream(closure_1_1, undefined);
        windowOpen = windowOpen.getWindowOpen(constants.CHANNEL_CALL_POPOUT) && voiceChannelId.getVoiceChannelId() === channelId;
        if (!windowOpen) {
          closure_1(dependencyMap[19])(closure_1_1);
        }
      } else {
        channel = channel.getChannel(channelId);
        closure_1(dependencyMap[15])(null != channel, "Cannot join a null voice channel");
        let isChannelFullResult = !inChannel.isInChannel(channelId);
        inChannel.isInChannel(channelId);
        const tmp5 = dependencyMap;
        const tmp7 = inChannel;
        if (isChannelFullResult) {
          obj = closure_0(tmp5[16]);
          isChannelFullResult = obj.isChannelFull(channel, tmp7, GuildStore);
        }
      }
    };
    obj.call(closure_0, false, false, null, fn);
  });
}
