// Module ID: 6573
// Function ID: 6574
// Name: clipPayloadUtils
// Dependencies: [32, 6574, 1071, 5451, 6575, 6576, 1258, 2]
// Exports: getClipCreatedAt, getClipEventsTimeline, getClipParticipantIds, getClipSyncTimestamp, getClipTrimWindow

// Module 6573 (clipPayloadUtils)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import Constants2 from "Constants" /* 5451 */;
import ClipsSpeakerVolume from "ClipsSpeakerVolume" /* 6575 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import ClipsConstants from "ClipsConstants" /* 6574 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, map, obj, set, set2;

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
  _require = clip;
  let tmp = getClipAbsoluteTrimWindow(clip);
  let editMetadata = clip.editMetadata;
  let soundboardAudio;
  const _Set = Set;
  if (editMetadata != null) {
    soundboardAudio = editMetadata.soundboardAudio;
  }
  if (false !== soundboardAudio) {
    let flatMapResult;
    if (null != tmp) {
      let tmp3 = _require;
      obj = require("ClipsEventTracker");
      const soundboardActivity = obj.getSoundboardActivity(clip.timeline, tmp.absoluteStart, tmp.absoluteEnd);
      flatMapResult = soundboardActivity.flatMap((soundboardUserIds) => soundboardUserIds.soundboardUserIds);
    }
    const self = this;
    const self2 = this;
    const _Set1 = new _Set(flatMapResult);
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
      let hasItem1 = !tmp3;
      if (tmp3) {
        hasItem1 = _Set1.has(item);
      }
      return hasItem1;
    });
    return found.slice(0, closure_4);
  }
  flatMapResult = [];
}
export { ServerClipGameEventType };
export const ServerClipEmotionType = obj2;
export { isVoiceSpeaking };
export { getClipSpeakingEvents };
export function getClipEventsTimeline(clip) {
  let absoluteEnd;
  let absoluteStart;
  let obj5;
  let soundboardUserIds;
  let timestamp;
  _require = clip;
  const tmp2 = getClipAbsoluteTrimWindow(clip);
  if (null != tmp2) {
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
    ({ absoluteStart, absoluteEnd } = tmp2);
    let editMetadata = clip.editMetadata;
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
    let editMetadata2 = clip.editMetadata;
    let soundboardAudio;
    if (editMetadata2 != null) {
      soundboardAudio = editMetadata2.soundboardAudio;
    }
    if (false !== soundboardAudio) {
      const timeline2 = clip.timeline;
      const found = timeline2.filter((signal) => signal.signal.type === constants.SOUNDBOARD);
      if (found.length > 0) {
        const timeline3 = clip.timeline;
        const items1 = [];
        HermesBuiltin.arraySpread(items1, found, HermesBuiltin.arraySpread(items1, timeline3.filter((signal) => {
          const editMetadata = clip.editMetadata;
          let voiceAudio;
          if (editMetadata != null) {
            voiceAudio = editMetadata.voiceAudio;
          }
          let tmp3 = false !== voiceAudio && signal.signal.type === metroRequire.SPEAKING;
          if (tmp3) {
            const userId = signal.signal.userId;
            const editMetadata2 = tmp.editMetadata;
            let hasItem;
            if (editMetadata2 != null) {
              const mutedSpeakerIds = editMetadata2.mutedSpeakerIds;
              if (mutedSpeakerIds != null) {
                hasItem = mutedSpeakerIds.includes(userId);
              }
            }
            let tmp6 = true === hasItem;
            if (!tmp6) {
              const editMetadata3 = tmp.editMetadata;
              let speakerVolumes;
              const sanitizeSpeakerVolumes = ClipsSpeakerVolume.sanitizeSpeakerVolumes;
              ClipsSpeakerVolume;
              if (editMetadata3 != null) {
                speakerVolumes = editMetadata3.speakerVolumes;
              }
              tmp6 = 0 === sanitizeSpeakerVolumes(speakerVolumes)[userId];
            }
            tmp3 = !tmp6;
          }
          return tmp3;
        }), 0));
        arr5.length = 0;
        const _Set3 = Set;
        const self5 = this;
        let self4 = this;
        set = new Set();
        const obj11 = require("ClipsEventTracker");
        const soundboardActivity = obj11.getSoundboardActivity(items1, absoluteStart, absoluteEnd);
        let tmp6 = soundboardActivity;
        for (const item10033 of soundboardActivity) {
          ({ timestamp, soundboardUserIds } = item10033);
          let _Set = Set;
          let items2 = [];
          let arraySpreadResult3 = HermesBuiltin.arraySpread(items2, soundboardUserIds, HermesBuiltin.arraySpread(items2, item10033.speakingUserIds, 0));
          let self = this;
          let self2 = this;
          let set1 = new Set(items2);
          let tmp13 = set1;
          obj = set1;
          let _Set2 = Set;
          let items3 = [];
          let arraySpreadResult4 = HermesBuiltin.arraySpread(items3, set1, HermesBuiltin.arraySpread(items3, set, 0));
          let self3 = this;
          self4 = this;
          set2 = new Set(items3);
          for (const item10068 of set2) {
            let tmp23 = item10068;
            let hasItem = set.has(item10068);
            if (hasItem !== obj.has(item10068)) {
              let NONE;
              obj2 = { timestamp_ms: Math.round(timestamp - absoluteStart), speaking: obj3 };
              let _Math = Math;
              let push = arr5.push;
              let obj3 = { user_id: tmp23, speaking_flags: NONE };
              let tmp30 = SpeakingFlags;
              if (obj.has(tmp23)) {
                NONE = tmp30.VOICE;
              } else {
                NONE = tmp30.NONE;
              }
              let arr = push(obj2);
            }
            continue;
          }
          set = tmp13;
          continue;
        }
      }
    }
    const timeline = clip.timeline;
    const iter = timeline[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp37 = nextResult;
      if (nextResult.signal.type !== constants.GAME_EVENT) {
        continue;
      } else {
        if (tmp37.timestamp >= absoluteStart) {
          if (tmp37.timestamp <= absoluteEnd) {
            let tmp71 = obj;
            let DEATH = obj.UNKNOWN;
            let eventType = tmp37.signal.eventType;
            let tmp73 = constants2;
            if (constants2.KILL === eventType) {
              DEATH = tmp71.KILL;
            } else if (tmp73.MULTIKILL === eventType) {
              DEATH = tmp71.MULTIKILL;
            } else if (tmp73.DEATH === eventType) {
              DEATH = tmp71.DEATH;
            }
            let obj4 = { timestamp_ms: Math.round(tmp37.timestamp - absoluteStart), game: obj5 };
            let _Math2 = Math;
            let push2 = arr5.push;
            obj5 = { type: DEATH, event_name: tmp37.signal.eventName };
            let push2Result = push2(obj4);
          }
        }
        continue;
      }
      continue;
    }
    for (const item10127 of items) {
      let tmp44 = item10127;
      let tmp45 = item10127.peakMs < absoluteStart;
      if (!tmp45) {
        tmp45 = tmp44.peakMs >= absoluteEnd;
      }
      if (!tmp45) {
        let SHOUTING;
        let obj6 = { timestamp_ms: Math.round(tmp44.peakMs - absoluteStart), emotion: obj7 };
        let _Math3 = Math;
        let push3 = arr5.push;
        if (tmp44.type === constants.LAUGHTER) {
          SHOUTING = obj2.LAUGHTER;
        } else {
          SHOUTING = obj2.SHOUTING;
        }
        let obj7 = { type: SHOUTING };
        let push3Result = push3(obj6);
      }
      continue;
    }
    const sorted = arr5.sort((timestamp_ms, timestamp_ms2) => timestamp_ms.timestamp_ms - timestamp_ms2.timestamp_ms);
    const substr = arr5.slice(0, closure_5);
    if (substr.length !== arr5.length) {
      const obj8 = { clip_uuid: clip.id, clip_event_timeline_size: arr5.length, clip_runtime };
      const obj9 = AnalyticsUtilsDefault;
      obj9.track(AnalyticEvents.CLIP_TIMELINE_TRIMMED, obj8);
    }
    let tmp59;
    if (substr.length > 0) {
      tmp59 = substr;
    }
    return tmp59;
  }
}
