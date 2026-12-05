// Module ID: 16981
// Function ID: 16982
// Name: PlayableStore
// Dependencies: [5413, 2123, 1071, 5414, 9820, 1091, 16982, 6085, 504, 572, 2]

// Module 16981 (PlayableStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import ConstantsIOS from "ConstantsIOS" /* 1091 */;
import AdCreativeType from "AdCreativeType" /* 6085 */;
import DiscordAppStateDefault from "DiscordAppState" /* 9820 */;
import PlayableAnalytics from "PlayableAnalytics" /* 16982 */;
import FramesStore from "FramesStore" /* 5413 */;
import AppStateStore from "AppStateStore" /* 2123 */;
import FramesConstants from "FramesConstants" /* 5414 */;
import size from "module_2" /* 2 */;

let _null;

let c10;
let c9;
let unpackModuleId;
function pauseOrResumeTimer(startedAt) {
  let diff;
  startedAt = startedAt.startedAt;
  obj = DiscordAppStateDefault;
  const state = obj.getState();
  let tmp3 = state === ConstantsIOS.AppStates.ACTIVE && 0 === startedAt.pauseReasons.size;
  if (tmp3) {
    let flag;
    if (null == startedAt) {
      const obj2 = { startedAt: Date.now() };
      const merged = Object.assign(startedAt);
      const _Date = Date;
      obj = obj2;
      flag = true;
    }
    return flag;
  }
  if (!tmp3) {
    tmp3 = !tmp;
  }
  let flag2 = !tmp3;
  if (flag2) {
    const _Date2 = Date;
    const obj3 = { playedMsBeforeRun: startedAt.playedMsBeforeRun + diff, startedAt: null };
    diff = Date.now() - startedAt;
    const merged1 = Object.assign(startedAt);
    obj = obj3;
    flag2 = true;
  }
  flag = flag2;
}
const AnalyticEvents = Constants.AnalyticEvents;
({ asLaunched: c9, makeFrameId: c10, MAIN_SURFACE: unpackModuleId } = FramesConstants);
let c12 = 30000;
const _false = null;
let obj = null;
let set = new Set();
const Store = get_initializedDefault.Store;
class PlayableStore extends Store {
  initialize() {
    this.waitFor(FramesStore, AppStateStore);
  }
  isPendingLaunch(id) {
    let launchId;
    if (_null != null) {
      launchId = _null.launchId;
    }
    return launchId === id;
  }
  getPlayableForFrame(frameId) {
    frameId = undefined;
    if (obj != null) {
      frameId = obj.frameId;
    }
    let playable = null;
    if (frameId === frameId) {
      playable = obj.playable;
    }
    return playable;
  }
  getLaunchedPlayableForFrame(frameId) {
    let playableForFrame = this.getPlayableForFrame(frameId);
    if (playableForFrame == null) {
      frameId = undefined;
      if (_null != null) {
        frameId = _null.frameId;
      }
      let playable = null;
      if (frameId === frameId) {
        playable = _null.playable;
      }
      playableForFrame = playable;
    }
    return playableForFrame;
  }
  getTimerState(id) {
    id = undefined;
    if (obj != null) {
      id = obj.playable.id;
    }
    let tmp2 = null;
    if (id === id) {
      tmp2 = obj;
    }
    return tmp2;
  }
  getPlayingPlayableId() {
    let id;
    if (obj != null) {
      id = obj.playable.id;
    }
    if (id == null) {
      id = null;
    }
    return id;
  }
  isPlayableCompleted(id) {
    return set.has(id);
  }
  isRunning(arg0) {
    let id;
    if (obj != null) {
      id = obj.playable.id;
    }
    return id === arg0 && null != obj.startedAt;
  }
  getRewardRemainingMs(playingPlayableId) {
    let bound = null;
    if (null != obj) {
      bound = null;
      if (obj.playable.id === playingPlayableId) {
        const self = this;
        const _Math = Math;
        const result = 1000 * obj.playable.rewardTimerSeconds;
        bound = Math.max(0, result - this.getPlayedMs(playingPlayableId));
      }
    }
    return bound;
  }
  getPlayedMs(id) {
    let sum = null;
    if (null != obj) {
      sum = null;
      if (obj.playable.id === id) {
        let num = 0;
        const playedMsBeforeRun = obj.playedMsBeforeRun;
        if (null != obj.startedAt) {
          const _Date = Date;
          num = Date.now() - obj.startedAt;
        }
        sum = playedMsBeforeRun + num;
      }
    }
    return sum;
  }
  getCompletionRemainingMs(playingPlayableId) {
    const playedMs = this.getPlayedMs(playingPlayableId);
    let bound = null;
    if (null != playedMs) {
      const _Math = Math;
      bound = Math.max(0, c12 - playedMs);
    }
    return bound;
  }
}
const prototype = PlayableStore.prototype;
PlayableStore.displayName = "PlayableStore";
obj = {
  LOGOUT: function handleLogout() {
    let c3 = null;
    new Set();
  },
  PLAYABLE_LAUNCH: function handlePlayableLaunch(playable) {
    let c3 = { playable: playable.playable, launchId: playable.launchId, impressionId: playable.impressionId };
    return false;
  },
  PLAYABLE_LAUNCH_COMPLETE: function handlePlayableLaunchComplete(launchId) {
    let obj4;
    let launchId1;
    launchId = launchId.launchId;
    if (_null != null) {
      launchId1 = _null.launchId;
    }
    if (launchId1 !== launchId) {
      return false;
    } else {
      const playable = _null.playable;
      if (launchId.success) {
        let flag2;
        const frame = FramesStore.getFrame(launchId.frameId);
        let applicationId;
        if (frame != null) {
          applicationId = frame.applicationId;
        }
        if (applicationId !== playable.applicationId) {
          _null = null;
          flag2 = false;
        } else {
          _null.frameId = frame.id;
          const tmp11 = React4(frame);
          let iframeId;
          if (tmp11 != null) {
            iframeId = tmp11.data.iframeId;
          }
          if (null != iframeId) {
            const id = frame.id;
            _null = null;
            let frameId;
            if (obj != null) {
              frameId = obj.frameId;
            }
            if (frameId !== id) {
              obj = { playable, impressionId: tmp8, frameId: id, playedMsBeforeRun: 0, pauseReasons: set, rewardReached: false, completionReached: false, startedAt: null };
              const _Set = Set;
              const self = this;
              const self2 = this;
              set = new Set();
              pauseOrResumeTimer(obj);
              const obj3 = { event: AnalyticEvents.AD_PLAYABLE_PROGRESSED, properties: obj4 };
              obj4 = { progress: 0, threshold_met: obj.rewardReached, reward_timer_seconds: obj.playable.rewardTimerSeconds };
              const obj2 = PlayableAnalytics;
              obj2.trackPlayableEvent(obj.playable.id, obj.impressionId, obj3);
            }
            flag2 = flag3;
          }
        }
        return flag2;
      } else {
        _null = null;
        return false;
      }
    }
  },
  FRAME_IFRAME_MOUNT: function handleFrameIframeMount(frameId) {
    let obj4;
    frameId = frameId.frameId;
    const frame = FramesStore.getFrame(frameId);
    let playable;
    if (_null != null) {
      playable = _null.playable;
    }
    let tmp3 = null != playable;
    if (tmp3) {
      let applicationId1;
      const applicationId = playable.applicationId;
      if (frame != null) {
        applicationId1 = frame.applicationId;
      }
      tmp3 = applicationId === applicationId1;
    }
    if (tmp3) {
      let frameId1;
      if (_null != null) {
        frameId1 = _null.frameId;
      }
      let tmp6 = frameId1 === frameId;
      if (tmp6) {
        let impressionId;
        if (_null != null) {
          impressionId = _null.impressionId;
        }
        _null = null;
        let frameId2;
        if (obj != null) {
          frameId2 = obj.frameId;
        }
        if (frameId2 !== frameId) {
          obj = { playable, impressionId, frameId, playedMsBeforeRun: 0, pauseReasons: set, rewardReached: false, completionReached: false, startedAt: null };
          const _Set = Set;
          const self = this;
          const self2 = this;
          set = new Set();
          pauseOrResumeTimer(obj);
          const obj3 = { event: AnalyticEvents.AD_PLAYABLE_PROGRESSED, properties: obj4 };
          obj4 = { progress: 0, threshold_met: obj.rewardReached, reward_timer_seconds: obj.playable.rewardTimerSeconds };
          const obj2 = PlayableAnalytics;
          obj2.trackPlayableEvent(obj.playable.id, obj.impressionId, obj3);
        }
        tmp6 = flag;
      }
      tmp3 = tmp6;
    }
    return tmp3;
  },
  FRAME_STOP: function handleFrameStop(arg0) {
    let applicationId;
    let frameId;
    let obj3;
    ({ frameId, applicationId } = arg0);
    let applicationId1;
    if (_null != null) {
      applicationId1 = _null.playable.applicationId;
    }
    const tmp2 = applicationId1 === applicationId && frameId === authStore(applicationId, unpackModuleId);
    if (tmp2) {
      _null = null;
    }
    if (null != obj) {
      if (obj.frameId === frameId) {
        const playedMs = playableStore.getPlayedMs(obj.playable.id);
        obj = PlayableAnalytics;
        const obj2 = { event: AnalyticEvents.AD_PLAYABLE_CLOSED, properties: obj3 };
        obj3 = { elapsed_ms: playedMs, threshold_met: obj.rewardReached, reward_timer_seconds: obj.playable.rewardTimerSeconds };
        obj.trackPlayableEvent(obj.playable.id, obj.impressionId, obj2);
        obj = null;
      }
    }
    return false;
  },
  PLAYABLE_REWARD_TIMER_COMPLETE: function handlePlayableRewardTimerComplete(playableId) {
    let obj4;
    playableId = playableId.playableId;
    if (null != obj) {
      if (obj.playable.id === playableId) {
        if (!obj.rewardReached) {
          obj = { rewardReached: true };
          const merged = Object.assign(obj);
          const _Math = Math;
          const bound = Math.min(1, playableStore.getPlayedMs(playableId) / c12);
          const obj3 = { event: AnalyticEvents.AD_PLAYABLE_PROGRESSED, properties: obj4 };
          obj4 = { progress: bound, threshold_met: obj.rewardReached, reward_timer_seconds: obj.playable.rewardTimerSeconds };
          const obj2 = PlayableAnalytics;
          obj2.trackPlayableEvent(obj.playable.id, obj.impressionId, obj3);
        }
      }
    }
    return false;
  },
  PLAYABLE_COMPLETION_REACHED: function handlePlayableCompletionReached(arg0) {
    let obj4;
    if (null != obj) {
      if (obj.playable.id === tmp) {
        if (!obj.completionReached) {
          obj = { completionReached: true };
          const merged = Object.assign(obj);
          const obj3 = { event: AnalyticEvents.AD_PLAYABLE_PROGRESSED, properties: obj4 };
          obj4 = { progress: 1, threshold_met: obj.rewardReached, reward_timer_seconds: obj.playable.rewardTimerSeconds };
          const obj2 = PlayableAnalytics;
          obj2.trackPlayableEvent(obj.playable.id, obj.impressionId, obj3);
        }
      }
    }
    return false;
  },
  PLAYABLE_REWARD_CLAIM_SUCCESS: function handleClaimPlayableRewardSuccess(playableId) {
    playableId = playableId.playableId;
    set = new Set(set);
    set.add(playableId);
  },
  QUESTS_FETCH_QUEST_TO_DELIVER_SUCCESS: function handleFetchQuestToDeliverSuccess(creative) {
    creative = creative.creative;
    let type;
    if (creative != null) {
      type = creative.type;
    }
    if (type === AdCreativeType.AdCreativeType.PLAYABLE) {
      if (set.has(creative.playable.id)) {
        const _Set = Set;
        const self = this;
        const self2 = this;
        set = new Set(set);
        set.delete(creative.playable.id);
      }
    }
    return false;
  },
  APP_STATE_UPDATE: function handleVisibilityChange() {
    const tmp = null != obj && pauseOrResumeTimer(obj);
    return tmp;
  },
  PLAYABLE_TIMER_PAUSE: function handleTimerPause(reason) {
    reason = reason.reason;
    let frameId1;
    const frameId = reason.frameId;
    if (obj != null) {
      frameId1 = obj.frameId;
    }
    if (frameId1 === frameId) {
      const pauseReasons = obj.pauseReasons;
      if (!pauseReasons.has(reason)) {
        const _Set = Set;
        const self = this;
        const self2 = this;
        set = new Set(obj.pauseReasons);
        set.add(reason);
        obj = { pauseReasons: set };
        const merged = Object.assign(obj);
        pauseOrResumeTimer(obj);
        return true;
      }
    }
    return false;
  },
  PLAYABLE_TIMER_RESUME: function handleTimerResume(reason) {
    reason = reason.reason;
    let frameId1;
    const frameId = reason.frameId;
    if (obj != null) {
      frameId1 = obj.frameId;
    }
    if (frameId1 === frameId) {
      const pauseReasons = obj.pauseReasons;
      if (pauseReasons.has(reason)) {
        const _Set = Set;
        const self = this;
        const self2 = this;
        set = new Set(obj.pauseReasons);
        set.delete(reason);
        obj = { pauseReasons: set };
        const merged = Object.assign(obj);
        pauseOrResumeTimer(obj);
        return true;
      }
    }
    return false;
  }
};
const playableStore = new PlayableStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/quests/native/PlayableStore.tsx");

export default playableStore;
export const PLAYABLE_COMPLETION_MS = 30000;
