// Module ID: 17662
// Function ID: 17663
// Name: PlayableStore
// Dependencies: [5579, 2127, 1071, 5580, 10060, 1091, 10058, 17663, 6278, 504, 572, 2]

// Module 17662 (PlayableStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import ConstantsIOS from "ConstantsIOS" /* 1091 */;
import AdCreativeType from "AdCreativeType" /* 6278 */;
import PlayableTypes from "PlayableTypes" /* 10058 */;
import DiscordAppStateDefault from "DiscordAppState" /* 10060 */;
import PlayableAnalytics from "PlayableAnalytics" /* 17663 */;
import FramesStore from "FramesStore" /* 5579 */;
import AppStateStore from "AppStateStore" /* 2127 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import size from "module_2" /* 2 */;

let _null, _null2;

let c10;
let closure_12;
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
function markPageLoaded(pauseReasons) {
  let obj2;
  pauseReasons = pauseReasons.pauseReasons;
  if (pauseReasons.has(PlayableTypes.PlayableTimerPauseReason.LOADING)) {
    if (!pauseReasons.hasLoaded) {
      obj = { event: AnalyticEvents.AD_PLAYABLE_PROGRESSED, properties: obj2 };
      obj2 = { progress: 0, threshold_met: pauseReasons.rewardReached, reward_timer_seconds: pauseReasons.playable.rewardTimerSeconds };
      const tmpResult = PlayableAnalytics;
      tmpResult.trackPlayableEvent(pauseReasons.playable.id, pauseReasons.impressionId, obj);
    }
    const _Set = Set;
    const self = this;
    const self2 = this;
    set = new Set(pauseReasons.pauseReasons);
    set.delete(PlayableTypes.PlayableTimerPauseReason.LOADING);
    const obj3 = { pauseReasons: set, hasLoaded: true };
    const merged = Object.assign(pauseReasons);
    obj = obj3;
    pauseOrResumeTimer(obj3);
    return true;
  } else {
    return false;
  }
}
const AnalyticEvents = Constants.AnalyticEvents;
({ asLaunched: c10, makeFrameId: unpackModuleId, MAIN_SURFACE: closure_12 } = FramesConstants);
let c13 = 30000;
const _false = null;
let obj = null;
let c5 = null;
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
  isAwaitingEngagement(frameId) {
    frameId = undefined;
    if (obj != null) {
      frameId = obj.frameId;
    }
    return frameId === frameId && !obj.hasEngaged;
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
      bound = Math.max(0, c13 - playedMs);
    }
    return bound;
  }
}
const prototype = PlayableStore.prototype;
PlayableStore.displayName = "PlayableStore";
obj = {
  LOGOUT: function handleLogout() {
    let c3 = null;
    let c5 = null;
    new Set();
  },
  PLAYABLE_LAUNCH: function handlePlayableLaunch(playable) {
    let c3 = { playable: playable.playable, launchId: playable.launchId, impressionId: playable.impressionId };
    return false;
  },
  PLAYABLE_LAUNCH_COMPLETE: function handlePlayableLaunchComplete(launchId) {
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
        obj = FramesStore;
        const frame = FramesStore.getFrame(launchId.frameId);
        let applicationId;
        if (frame != null) {
          applicationId = frame.applicationId;
        }
        if (applicationId !== playable.applicationId) {
          _null = null;
          return false;
        } else {
          _null.frameId = frame.id;
          const tmp14 = authStore(frame);
          let iframeId;
          if (tmp14 != null) {
            iframeId = tmp14.data.iframeId;
          }
          let tmp5;
          if (null != iframeId) {
            const id = frame.id;
            _null = null;
            let frameId;
            if (obj != null) {
              frameId = obj.frameId;
            }
            if (frameId !== id) {
              const _Set = Set;
              const obj2 = { playable, impressionId: tmp11, frameId: id, iframeId, hasLoaded: false, hasEngaged: false, playedMsBeforeRun: 0, pauseReasons: set, rewardReached: false, completionReached: false, startedAt: null };
              const items = [PlayableTypes.PlayableTimerPauseReason.LOADING];
              const self = this;
              const self2 = this;
              obj = obj2;
              set = new Set(items);
              if (obj.isPageLoaded(id, iframeId)) {
                markPageLoaded(obj);
              }
            }
            tmp5 = flag2;
          }
          return tmp5;
        }
      } else {
        _null = null;
        return false;
      }
    }
  },
  FRAME_IFRAME_MOUNT: function handleFrameIframeMount(arg0) {
    let frameId;
    let iframeId;
    let obj4;
    let set1;
    ({ frameId, iframeId } = arg0);
    let frameId1;
    if (obj != null) {
      frameId1 = obj.frameId;
    }
    let tmp2 = null;
    if (frameId1 === frameId) {
      tmp2 = obj;
    }
    let playable1;
    if (tmp2 != null) {
      playable1 = tmp2.playable;
    }
    let impressionId1;
    if (tmp2 != null) {
      impressionId1 = tmp2.impressionId;
    }
    let impressionId = impressionId1;
    let playable = playable1;
    if (null != _null) {
      impressionId = impressionId1;
      playable = playable1;
      if (frameId === unpackModuleId(_null.playable.applicationId, authStore2)) {
        playable = _null.playable;
        impressionId = _null.impressionId;
      }
    }
    if (null != playable) {
      const _Date = Date;
      let c5 = { iframeId, frameId, playableId: playable.id, impressionId, startedAt: Date.now() };
      const obj3 = { event: AnalyticEvents.AD_PLAYABLE_LOAD_STARTED, properties: obj4 };
      const obj2 = { iframeId, frameId, playableId: playable.id, impressionId, startedAt: Date.now() };
      obj4 = { load_attempt_id: iframeId };
      const obj5 = PlayableAnalytics;
      obj5.trackPlayableEvent(playable.id, impressionId, obj3);
    }
    let frameId2;
    if (obj != null) {
      frameId2 = obj.frameId;
    }
    if (frameId2 === frameId) {
      if (obj.iframeId !== iframeId) {
        obj = { iframeId };
        const merged = Object.assign(obj);
        const LOADING = PlayableTypes.PlayableTimerPauseReason.LOADING;
        let frameId3;
        if (obj != null) {
          frameId3 = obj.frameId;
        }
        if (frameId3 === frameId) {
          const pauseReasons = obj.pauseReasons;
          if (!pauseReasons.has(LOADING)) {
            const _Set = Set;
            const self = this;
            const self2 = this;
            set = new Set(obj.pauseReasons);
            set.add(LOADING);
            const obj6 = { pauseReasons: set };
            const merged1 = Object.assign(obj);
            obj = obj6;
            pauseOrResumeTimer(obj6);
          }
        }
      }
      return obj.iframeId !== iframeId;
    } else {
      const frame = FramesStore.getFrame(frameId);
      let playable2;
      const obj8 = FramesStore;
      if (_null != null) {
        playable2 = _null.playable;
      }
      let tmp12 = null != playable2;
      if (tmp12) {
        let applicationId1;
        const applicationId = playable2.applicationId;
        if (frame != null) {
          applicationId1 = frame.applicationId;
        }
        tmp12 = applicationId === applicationId1;
      }
      if (tmp12) {
        let frameId4;
        if (_null != null) {
          frameId4 = _null.frameId;
        }
        let tmp15 = frameId4 === frameId;
        if (tmp15) {
          let impressionId2;
          if (_null != null) {
            impressionId2 = _null.impressionId;
          }
          _null = null;
          let frameId5;
          if (obj != null) {
            frameId5 = obj.frameId;
          }
          if (frameId5 !== frameId) {
            const _Set2 = Set;
            const obj7 = { playable: playable2, impressionId: impressionId2, frameId, iframeId, hasLoaded: false, hasEngaged: false, playedMsBeforeRun: 0, pauseReasons: set1, rewardReached: false, completionReached: false, startedAt: null };
            const items = [PlayableTypes.PlayableTimerPauseReason.LOADING];
            const self3 = this;
            const self4 = this;
            obj = obj7;
            set1 = new Set(items);
            if (obj8.isPageLoaded(frameId, iframeId)) {
              markPageLoaded(obj);
            }
          }
          tmp15 = flag;
        }
        tmp12 = tmp15;
      }
      return tmp12;
    }
  },
  FRAME_PAGE_LOADED: function handleFramePageLoaded(arg0) {
    let frameId;
    let iframeId;
    let impressionId;
    let obj2;
    let playableId;
    ({ frameId, iframeId } = arg0);
    let iframeId1;
    if (_null2 != null) {
      iframeId1 = _null2.iframeId;
    }
    if (iframeId1 === iframeId) {
      _null2 = null;
      const LOADED = PlayableTypes.PlayableLoadResult.LOADED;
      obj = { event: AnalyticEvents.AD_PLAYABLE_LOAD_ENDED, properties: obj2 };
      const _Date = Date;
      obj2 = { load_attempt_id: _null2.iframeId, result: LOADED, duration_ms: Date.now() - _null2.startedAt };
      const trackPlayableEvent = PlayableAnalytics.trackPlayableEvent;
      ({ playableId, impressionId } = _null2);
      PlayableAnalytics;
      trackPlayableEvent(playableId, impressionId, obj);
    }
    let frameId1;
    if (obj != null) {
      frameId1 = obj.frameId;
    }
    let tmp3 = frameId1 === frameId && obj.iframeId === iframeId;
    if (tmp3) {
      tmp3 = FramesStore.isPageLoaded(frameId, iframeId) && markPageLoaded(obj);
      const isPageLoadedResult = FramesStore.isPageLoaded(frameId, iframeId) && markPageLoaded(obj);
    }
    return tmp3;
  },
  FRAME_IFRAME_UNMOUNT: function handleFrameIframeUnmount(arg0) {
    let frameId;
    let iframeId;
    ({ frameId, iframeId } = arg0);
    let iframeId1;
    if (_null2 != null) {
      iframeId1 = _null2.iframeId;
    }
    if (iframeId1 === iframeId) {
      _null2 = null;
    }
    let frameId1;
    if (obj != null) {
      frameId1 = obj.frameId;
    }
    let tmp3 = frameId1 === frameId && obj.iframeId === iframeId;
    if (tmp3) {
      const LOADING = PlayableTypes.PlayableTimerPauseReason.LOADING;
      let frameId2;
      if (obj != null) {
        frameId2 = obj.frameId;
      }
      let flag = false;
      if (frameId2 === frameId) {
        const pauseReasons = obj.pauseReasons;
        flag = false;
        if (!pauseReasons.has(LOADING)) {
          const _Set = Set;
          const self = this;
          const self2 = this;
          set = new Set(obj.pauseReasons);
          set.add(LOADING);
          obj = { pauseReasons: set };
          const merged = Object.assign(obj);
          pauseOrResumeTimer(obj);
          flag = true;
        }
      }
      tmp3 = flag;
    }
    return tmp3;
  },
  FRAME_STOP: function handleFrameStop(arg0) {
    let applicationId;
    let frameId;
    let impressionId;
    let obj2;
    let obj5;
    let playableId;
    ({ frameId, applicationId } = arg0);
    let frameId1;
    if (_null2 != null) {
      frameId1 = _null2.frameId;
    }
    if (frameId1 === frameId) {
      _null2 = null;
      const CLOSED_BEFORE_LOAD = PlayableTypes.PlayableLoadResult.CLOSED_BEFORE_LOAD;
      obj = { event: AnalyticEvents.AD_PLAYABLE_LOAD_ENDED, properties: obj2 };
      const _Date = Date;
      obj2 = { load_attempt_id: _null2.iframeId, result: CLOSED_BEFORE_LOAD, duration_ms: Date.now() - _null2.startedAt };
      const trackPlayableEvent = PlayableAnalytics.trackPlayableEvent;
      ({ playableId, impressionId } = _null2);
      PlayableAnalytics;
      trackPlayableEvent(playableId, impressionId, obj);
    }
    let applicationId1;
    if (_null != null) {
      applicationId1 = _null.playable.applicationId;
    }
    const tmp3 = applicationId1 === applicationId && frameId === unpackModuleId(applicationId, authStore2);
    if (tmp3) {
      _null = null;
    }
    if (null != obj) {
      if (obj.frameId === frameId) {
        const playedMs = playableStore.getPlayedMs(obj.playable.id);
        const obj4 = { event: AnalyticEvents.AD_PLAYABLE_CLOSED, properties: obj5 };
        obj5 = { elapsed_ms: playedMs, threshold_met: obj.rewardReached, reward_timer_seconds: obj.playable.rewardTimerSeconds };
        const obj3 = PlayableAnalytics;
        obj3.trackPlayableEvent(obj.playable.id, obj.impressionId, obj4);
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
          const bound = Math.min(1, playableStore.getPlayedMs(playableId) / c13);
          const obj3 = { event: AnalyticEvents.AD_PLAYABLE_PROGRESSED, properties: obj4 };
          obj4 = { progress: bound, threshold_met: obj.rewardReached, reward_timer_seconds: obj.playable.rewardTimerSeconds };
          const obj2 = PlayableAnalytics;
          obj2.trackPlayableEvent(obj.playable.id, obj.impressionId, obj3);
        }
      }
    }
    return false;
  },
  PLAYABLE_ENGAGED: function handlePlayableEngaged(frameId) {
    let obj4;
    let frameId1;
    frameId = frameId.frameId;
    if (obj != null) {
      frameId1 = obj.frameId;
    }
    if (frameId1 === frameId) {
      if (null != obj.startedAt) {
        if (!obj.hasEngaged) {
          obj = { hasEngaged: true };
          const merged = Object.assign(obj);
          const playedMs = playableStore.getPlayedMs(obj.playable.id);
          const obj3 = { event: AnalyticEvents.AD_PLAYABLE_ENGAGED, properties: obj4 };
          obj4 = { elapsed_ms: playedMs };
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
