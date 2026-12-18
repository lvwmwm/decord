// Module ID: 6576
// Function ID: 6577
// Name: ClipsEventTracker
// Dependencies: [6574, 5451, 2]
// Exports: getSoundboardActivity

// Module 6576 (ClipsEventTracker)
import Constants from "Constants" /* 5451 */;
import ClipsConstants from "ClipsConstants" /* 6574 */;
import size from "module_2" /* 2 */;

let eventsAtTimestamp, set;

const ClipSignalTypes = ClipsConstants.ClipSignalTypes;
const SpeakingFlags = Constants.SpeakingFlags;
let closure_2 = { speakingUserIds: [], activeSoundboards: [] };
class EventTracker {
  constructor(arg0) {
    const obj = Object.create(new.target.prototype);
    obj.timeline = [];
    obj.userSpeakingStates = new Map();
    new Map();
    obj.activeSoundboards = new Map();
    new Map();
    obj.soundboardPlayCounts = new Map();
    const items = [...arg0];
    new Map();
    const sorted = items.sort((timestamp, timestamp2) => timestamp.timestamp - timestamp2.timestamp);
    set = new Set();
    const set1 = new Set();
    const iter = sorted[Symbol.iterator]();
    while (iter !== undefined) {
      let signal = iter.next().signal;
      let tmp5 = signal;
      if (signal.type === ClipSignalTypes.SPEAKING) {
        if (!set.has(tmp5.userId)) {
          let addResult = set.add(tmp5.userId);
          if (0 === tmp5.speakingFlags) {
            let userSpeakingStates = obj.userSpeakingStates;
            let result = userSpeakingStates.set(tmp5.userId, true);
          }
        }
      } else if (tmp5.type === tmp7.SOUNDBOARD) {
        let soundboardKey = obj.getSoundboardKey(tmp5.soundboardId, tmp5.userId);
        let tmp37 = soundboardKey;
        if (!set1.has(soundboardKey)) {
          let addResult1 = set1.add(tmp37);
          if (!tmp5.playing) {
            let soundboardPlayCounts = obj.soundboardPlayCounts;
            let result1 = soundboardPlayCounts.set(tmp37, 1);
            let activeSoundboards = obj.activeSoundboards;
            let result2 = activeSoundboards.set(tmp37, obj.soundboardFromSignal(tmp5));
          }
        }
      }
      continue;
    }
    const tmp20 = obj.userSpeakingStates.size > 0 || obj.activeSoundboards.size > 0;
    if (tmp20) {
      obj.appendSnapshot(0);
    }
    for (const item10096 of sorted) {
      let tmp22 = item10096;
      if (item10096.signal.type === ClipSignalTypes.SPEAKING) {
        let processSpeakingEventResult = obj.processSpeakingEvent(tmp22.signal);
      } else if (tmp22.signal.type === tmp24.SOUNDBOARD) {
        let result3 = obj.processSoundboardEvent(tmp22.signal);
      }
      let appendSnapshotResult1 = obj.appendSnapshot(tmp22.timestamp);
      continue;
    }
    return obj;
  }
  static fromAttachmentTimeline(arr) {
    let constants;
    const found = arr.filter((speaking) => null != speaking.speaking);
    return new EventTracker(found.map((timestamp) => {
      const obj = { timestamp: timestamp.timestamp_ms, signal: obj2 };
      return obj;
    }));
  }
  appendSnapshot(timestamp) {
    const timeline = this.timeline;
    const obj = { timestamp, snapshot: this.getCurrentSnapshot() };
    timeline.push(obj);
  }
  getSoundboardKey(soundboardId, userId) {
    return "" + soundboardId + ":" + userId;
  }
  soundboardFromSignal(soundboardId) {
    return { soundboardId: soundboardId.soundboardId, name: soundboardId.name, userId: soundboardId.userId, emojiId: soundboardId.emojiId, emojiName: soundboardId.emojiName, emojiAnimated: soundboardId.emojiAnimated };
  }
  processSpeakingEvent(signal) {
    const userSpeakingStates = this.userSpeakingStates;
    const result = userSpeakingStates.set(signal.userId, (signal.speakingFlags & SpeakingFlags.VOICE) === SpeakingFlags.VOICE);
  }
  processSoundboardEvent(signal) {
    const self = this;
    const soundboardKey = this.getSoundboardKey(signal.soundboardId, signal.userId);
    const soundboardPlayCounts = this.soundboardPlayCounts;
    let num = soundboardPlayCounts.get(soundboardKey);
    if (num == null) {
      num = 0;
    }
    if (signal.playing) {
      const soundboardPlayCounts3 = self.soundboardPlayCounts;
      const result = soundboardPlayCounts3.set(soundboardKey, num + 1);
      const activeSoundboards2 = self.activeSoundboards;
      const result1 = activeSoundboards2.set(soundboardKey, self.soundboardFromSignal(signal));
    } else {
      const _Math = Math;
      const bound = Math.max(0, num - 1);
      const soundboardPlayCounts2 = self.soundboardPlayCounts;
      const result2 = soundboardPlayCounts2.set(soundboardKey, bound);
      if (0 === bound) {
        const activeSoundboards = self.activeSoundboards;
        activeSoundboards.delete(soundboardKey);
      }
    }
  }
  getCurrentSnapshot() {
    let activeSoundboards;
    let found;
    const userSpeakingStates = this.userSpeakingStates;
    const obj = {
      speakingUserIds: found.map((item) => {
        let tmp;
        [tmp, ] = item;
        return tmp;
      }),
      activeSoundboards: Array.from(activeSoundboards.values())
    };
    const arr = Array.from(userSpeakingStates.entries());
    found = arr.filter((item) => {
      let tmp;
      [, tmp] = item;
      return tmp;
    });
    activeSoundboards = this.activeSoundboards;
    return obj;
  }
  getEventsAtTimestamp(timestamp) {
    let diff1;
    let snapshot;
    let sum;
    const self = this;
    let diff = this.timeline.length - 1;
    let num = -1;
    let num2 = -1;
    let num3 = 0;
    if (0 <= diff) {
      do {
        let _Math = Math;
        let rounded = Math.floor((num3 + diff) / 2);
        let tmp3 = num;
        sum = num3;
        if (self.timeline[rounded].timestamp <= timestamp) {
          sum = rounded + 1;
          tmp3 = rounded;
          diff1 = diff;
        } else {
          diff1 = rounded - 1;
        }
        num = tmp3;
        diff = diff1;
        num3 = sum;
        num2 = tmp3;
      } while (sum <= diff1);
    }
    if (-1 === num2) {
      snapshot = closure_2;
    } else {
      snapshot = self.timeline[num2].snapshot;
    }
    return snapshot;
  }
}
const prototype = EventTracker.prototype;
let result = size.fileFinishedImporting("modules/clips/ClipsEventTracker.tsx");

export { EventTracker };
export function getSoundboardActivity(items1, absoluteStart, absoluteEnd) {
  let closure_0 = absoluteStart;
  let closure_1 = absoluteEnd;
  closure_2 = new EventTracker(items1);
  let items = [absoluteStart, ...items1.map((timestamp) => timestamp.timestamp)];
  items1 = [...new Set(items)];
  new Set(items);
  const found = items1.filter((item) => item >= closure_0 && item < closure_1);
  const sorted = found.sort((arg0, arg1) => arg0 - arg1);
  return sorted.map((timestamp) => {
    let activeSoundboards;
    eventsAtTimestamp = eventsAtTimestamp.getEventsAtTimestamp(timestamp);
    const obj = {
      timestamp,
      speakingUserIds: eventsAtTimestamp.speakingUserIds,
      soundboardUserIds: activeSoundboards.flatMap((userId) => {
        let items1;
        userId = userId.userId;
        if (null != userId) {
          const items = [userId];
          items1 = items;
        } else {
          items1 = [];
        }
        return items1;
      })
    };
    activeSoundboards = eventsAtTimestamp.activeSoundboards;
    return obj;
  });
}
