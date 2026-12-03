// Module ID: 6480
// Function ID: 6481
// Name: clipPayloadUtils
// Dependencies: [32, 6481, 1071, 5366, 6482, 1257, 2]
// Exports: getClipCreatedAt, getClipEventsTimeline, getClipParticipantIds, getClipSyncTimestamp, getClipTrimWindow

// Module 6480 (clipPayloadUtils)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1257 */;
import Constants2 from "Constants" /* 5366 */;
import ClipsSpeakerVolume from "ClipsSpeakerVolume" /* 6482 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import ClipsConstants from "ClipsConstants" /* 6481 */;
import size from "module_2" /* 2 */;

let map, obj;

let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
function getClipAbsoluteTrimWindow(decision) {
  decision = decision.decision;
  let timestamp;
  if (decision != null) {
    timestamp = decision.timestamp;
  }
  if (null != timestamp) {
    const editMetadata = decision.editMetadata;
    let num;
    const _Math = Math;
    const _Math2 = Math;
    const length = decision.length;
    if (editMetadata != null) {
      num = editMetadata.start;
    }
    if (num == null) {
      num = 0;
    }
    const maxResult = max(0, min(length, 1000 * num));
    const editMetadata2 = decision.editMetadata;
    let end;
    const _Math3 = Math;
    const max2 = Math.max;
    const _Math4 = Math;
    const min2 = Math.min;
    const length2 = decision.length;
    if (editMetadata2 != null) {
      end = editMetadata2.end;
    }
    if (end == null) {
      end = decision.length / 1000;
    }
    const diff = decision.decision.timestamp - decision.length;
    obj = { absoluteStart: diff + maxResult, absoluteEnd: diff + max2(maxResult, min2(length2, 1000 * end)) };
    return obj;
  }
}
function isVoiceSpeaking(speakingFlags) {
  return (speakingFlags & SpeakingFlags.VOICE) === SpeakingFlags.VOICE;
}
function getClipSpeakingEvents(editMetadata) {
  let absoluteEnd;
  let absoluteStart;
  let num5;
  let obj5;
  let tmp13;
  let tmp14;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  let items = [];
  const tmp = getClipAbsoluteTrimWindow(editMetadata);
  if (null != tmp) {
    editMetadata = editMetadata.editMetadata;
    let voiceAudio;
    if (editMetadata != null) {
      voiceAudio = editMetadata.voiceAudio;
    }
    if (false !== voiceAudio) {
      ({ absoluteStart, absoluteEnd } = tmp);
      const timeline = editMetadata.timeline;
      const flatMapResult = timeline.flatMap((signal) => {
        signal = signal.signal;
        if (signal.type === metroRequire.SPEAKING) {
          let items;
          const userId = signal.userId;
          const editMetadata2 = editMetadata.editMetadata;
          let hasItem;
          const tmp8 = editMetadata;
          if (editMetadata2 != null) {
            const mutedSpeakerIds = editMetadata2.mutedSpeakerIds;
            if (mutedSpeakerIds != null) {
              hasItem = mutedSpeakerIds.includes(userId);
            }
          }
          let tmp3 = true === hasItem;
          if (!tmp3) {
            editMetadata = tmp8.editMetadata;
            let speakerVolumes;
            const sanitizeSpeakerVolumes = ClipsSpeakerVolume.sanitizeSpeakerVolumes;
            ClipsSpeakerVolume;
            if (editMetadata != null) {
              speakerVolumes = editMetadata.speakerVolumes;
            }
            tmp3 = 0 === sanitizeSpeakerVolumes(speakerVolumes)[userId];
          }
          if (!tmp3) {
            items = [{ timestamp: tmp, signal }];
            obj = { timestamp: tmp, signal };
          }
          return items;
        }
        items = [];
      });
      const sorted = flatMapResult.sort((timestamp, timestamp2) => timestamp.timestamp - timestamp2.timestamp);
      const _Map = Map;
      const self = this;
      const self2 = this;
      map = new Map();
      let num3 = 0;
      if (0 < sorted.length) {
        let num2 = 0;
        num3 = 0;
        if (sorted[0].timestamp < absoluteStart) {
          let signal = sorted[num2].signal;
          let tmp3 = isVoiceSpeaking;
          const result = map.set(signal.userId, isVoiceSpeaking(signal.speakingFlags));
          const sum = num2 + 1;
          num3 = sum;
          while (sum < sorted.length) {
            num2 = sum;
            num3 = sum;
            if (sorted[sum].timestamp >= absoluteStart) {
              break;
            }
          }
        }
      }
      let tmp8 = tmp28;
      const tmp7 = map[Symbol.iterator]();
      while (tmp7 !== undefined) {
        let tmp12 = _slicedToArray(tmp9, 2);
        [tmp13, tmp14] = tmp12;
        let tmp15 = tmp14;
        if (!tmp15) {
          tmp14 = flag;
        }
        if (tmp14) {
          let speaking = { user_id: tmp13, speaking_flags: num5 };
          num5 = 0;
          let push = items.push;
          if (tmp15) {
            num5 = SpeakingFlags.VOICE;
          }
          obj2 = { timestamp_ms: 0, speaking };
          let arr = push(obj2);
        }
        continue;
      }
      if (num3 < sorted.length) {
        if (sorted[num3].timestamp <= absoluteEnd) {
          while (true) {
            let tmp20 = sorted[num3];
            let signal2 = tmp20.signal;
            let timestamp = tmp20.timestamp;
            let tmp22 = isVoiceSpeaking(signal2.speakingFlags);
            let flag3 = map.get(signal2.userId);
            if (flag3 == null) {
              flag3 = false;
            }
            if (flag3 !== tmp22) {
              let result1 = map.set(signal2.userId, tmp22);
              let obj3 = { timestamp_ms: Math.round(timestamp - absoluteStart), speaking: obj5 };
              let _Math = Math;
              let push2 = items.push;
              obj5 = { user_id: null, speaking_flags: null };
              ({ userId: obj4.user_id, speakingFlags: obj4.speaking_flags } = signal2);
              let push2Result = push2(obj3);
            }
            let sum1 = num3 + 1;
            if (sum1 >= sorted.length) {
              break;
            } else {
              num3 = sum1;
              if (sorted[sum1].timestamp > absoluteEnd) {
                break;
              }
            }
          }
        }
      }
      return items;
    }
  }
  return items;
}
({ CLIPS_MAX_PARTICIPANTS: closure_4, CLIPS_MAX_TIMELINE_EVENTS: hasOwnProperty, ClipSignalTypes: metroRequire, GameEventType: metroImportDefault, CLIP_RUNTIME: metroImportAll } = ClipsConstants);
const AnalyticEvents = Constants.AnalyticEvents;
const SpeakingFlags = Constants2.SpeakingFlags;
const ServerClipGameEventType = { UNKNOWN: 0, [0]: "UNKNOWN", KILL: 1, [1]: "KILL", MULTIKILL: 2, [2]: "MULTIKILL", DEATH: 3, [3]: "DEATH" };
let obj2 = { UNKNOWN: 0, [0]: "UNKNOWN", LAUGHTER: 1, [1]: "LAUGHTER", SHOUTING: 2, [2]: "SHOUTING" };
let result = size.fileFinishedImporting("modules/clips/clipPayloadUtils.tsx");

export function getClipTrimWindow(editMetadata) {
  let end;
  let length2;
  let max2;
  let min2;
  editMetadata = editMetadata.editMetadata;
  let num;
  const _Math = Math;
  const _Math2 = Math;
  const length = editMetadata.length;
  if (editMetadata != null) {
    num = editMetadata.start;
  }
  if (num == null) {
    num = 0;
  }
  const maxResult = max(0, min(length, 1000 * num));
  const editMetadata2 = editMetadata.editMetadata;
  obj = { start: maxResult, end: max2(maxResult, min2(length2, 1000 * end)) };
  end = undefined;
  const _Math3 = Math;
  max2 = Math.max;
  const _Math4 = Math;
  min2 = Math.min;
  length2 = editMetadata.length;
  if (editMetadata2 != null) {
    end = editMetadata2.end;
  }
  if (end == null) {
    end = editMetadata.length / 1000;
  }
  return obj;
}
export { getClipAbsoluteTrimWindow };
export function getClipCreatedAt(createdAt) {
  const date = new Date(createdAt);
  return date.toISOString();
}
export function getClipSyncTimestamp(clip) {
  if (null != clip.syncTimestamp) {
    let length;
    const editMetadata = clip.editMetadata;
    let end;
    if (editMetadata != null) {
      end = editMetadata.end;
    }
    if (null != end) {
      length = 1000 * clip.editMetadata.end;
    } else {
      length = clip.length;
    }
    const _Date = Date;
    const self = this;
    const self2 = this;
    const date = new Date(clip.syncTimestamp - (clip.length - length));
    return date.toISOString();
  }
}
export function getClipParticipantIds(clip) {
  const users = clip.users;
  const found = users.filter((item) => {
    const editMetadata = clip.editMetadata;
    let hasItem;
    const tmp = clip;
    if (editMetadata != null) {
      const mutedSpeakerIds = editMetadata.mutedSpeakerIds;
      if (mutedSpeakerIds != null) {
        hasItem = mutedSpeakerIds.includes(item);
      }
    }
    let tmp3 = true === hasItem;
    if (!tmp3) {
      const editMetadata2 = tmp.editMetadata;
      let speakerVolumes;
      const sanitizeSpeakerVolumes = ClipsSpeakerVolume.sanitizeSpeakerVolumes;
      ClipsSpeakerVolume;
      if (editMetadata2 != null) {
        speakerVolumes = editMetadata2.speakerVolumes;
      }
      tmp3 = 0 === sanitizeSpeakerVolumes(speakerVolumes)[item];
    }
    return !tmp3;
  });
  return found.slice(0, closure_4);
}
export { ServerClipGameEventType };
export const ServerClipEmotionType = obj2;
export { isVoiceSpeaking };
export { getClipSpeakingEvents };
export function getClipEventsTimeline(clip) {
  let absoluteEnd;
  let absoluteStart;
  const tmp = getClipAbsoluteTrimWindow(clip);
  if (null != tmp) {
    const timeline1 = clip.timeline;
    let num;
    if (timeline1 != null) {
      num = timeline1.length;
    }
    if (num == null) {
      num = 0;
    }
    if (0 === num) {
      const audioEvents = clip.audioEvents;
      let num3;
      if (audioEvents != null) {
        num3 = audioEvents.length;
      }
      if (num3 == null) {
        num3 = 0;
      }
    }
    ({ absoluteStart, absoluteEnd } = tmp);
    const editMetadata = clip.editMetadata;
    let voiceAudio;
    if (editMetadata != null) {
      voiceAudio = editMetadata.voiceAudio;
    }
    if (false !== voiceAudio) {
      let audioEvents1 = clip.audioEvents;
      if (audioEvents1 == null) {
        audioEvents1 = [];
      }
      let items = audioEvents1;
    } else {
      items = [];
    }
    const arr5 = getClipSpeakingEvents(clip);
    const timeline = clip.timeline;
    const iter = timeline[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp9 = nextResult;
      if (nextResult.signal.type !== metroRequire.GAME_EVENT) {
        continue;
      } else {
        if (tmp9.timestamp >= absoluteStart) {
          if (tmp9.timestamp <= absoluteEnd) {
            let tmp34 = obj;
            let DEATH = obj.UNKNOWN;
            let eventType = tmp9.signal.eventType;
            let tmp36 = metroImportDefault;
            if (metroImportDefault.KILL === eventType) {
              DEATH = tmp34.KILL;
            } else if (tmp36.MULTIKILL === eventType) {
              DEATH = tmp34.MULTIKILL;
            } else if (tmp36.DEATH === eventType) {
              DEATH = tmp34.DEATH;
            }
            obj = { timestamp_ms: Math.round(tmp9.timestamp - absoluteStart), game: obj2 };
            let _Math = Math;
            let push = arr5.push;
            obj2 = { type: DEATH, event_name: tmp9.signal.eventName };
            let arr = push(obj);
          }
        }
        continue;
      }
      continue;
    }
    for (const item10057 of items) {
      let tmp16 = item10057;
      let tmp17 = item10057.peakMs < absoluteStart;
      if (!tmp17) {
        tmp17 = tmp16.peakMs > absoluteEnd;
      }
      if (!tmp17) {
        let SHOUTING;
        let obj3 = { timestamp_ms: Math.round(tmp16.peakMs - absoluteStart), emotion: obj4 };
        let _Math2 = Math;
        let push2 = arr5.push;
        if (tmp16.type === metroRequire.LAUGHTER) {
          SHOUTING = obj2.LAUGHTER;
        } else {
          SHOUTING = obj2.SHOUTING;
        }
        let obj4 = { type: SHOUTING };
        let push2Result = push2(obj3);
      }
      continue;
    }
    const sorted = arr5.sort((timestamp_ms, timestamp_ms2) => timestamp_ms.timestamp_ms - timestamp_ms2.timestamp_ms);
    const substr = arr5.slice(0, hasOwnProperty);
    if (substr.length !== arr5.length) {
      const obj6 = { clip_uuid: clip.id, clip_event_timeline_size: arr5.length, clip_runtime: metroImportAll };
      const obj5 = AnalyticsUtilsDefault;
      obj5.track(AnalyticEvents.CLIP_TIMELINE_TRIMMED, obj6);
    }
    let tmp31;
    if (substr.length > 0) {
      tmp31 = substr;
    }
    return tmp31;
  }
}
