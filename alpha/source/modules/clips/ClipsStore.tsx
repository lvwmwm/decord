// Module ID: 2145
// Function ID: 2146
// Name: ClipsStore
// Dependencies: [32, 5, 2146, 502, 6644, 1071, 5615, 16115, 5124, 16116, 1408, 16117, 16119, 16120, 504, 572, 2]

// Module 2145 (ClipsStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import FlagUtils from "FlagUtils" /* 1408 */;
import DiscordNativeDefault from "DiscordNative" /* 5124 */;
import ClipsDefaultSettingsUtils from "ClipsDefaultSettingsUtils" /* 16115 */;
import clipPOVOverlap from "clipPOVOverlap" /* 16117 */;
import DistributedClipsExperimentDefault from "DistributedClipsExperiment" /* 16119 */;
import AutoclippingDefaultOverrideExperiment2 from "AutoclippingDefaultOverrideExperiment" /* 16120 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import RunningGameStore from "RunningGameStore" /* 2146 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ClipsConstants from "ClipsConstants" /* 6644 */;
import Constants from "Constants" /* 1071 */;
import StreamSettingsConstants from "StreamSettingsConstants" /* 5615 */;
import size from "module_2" /* 2 */;

let _null, c4, c5, closure_2, revision;

let ClipsAutoDeleteScope;
let ClipsLengthSettings;
let DEFAULT_CLIPS_AUTO_DELETE_DAYS;
let DEFAULT_CLIPS_BITRATE_PERCENT;
let c10;
let c9;
let closure_12;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let map1;
let metroImportAll;
let metroImportDefault;
let unpackModuleId;
let obj = function _migrateDefaultStorage() {
  let clipsSettings;
  obj = _asyncToGenerator(async (arg0, value) => {
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c3;
      try {
        let storageLocation;
        let closure_1;
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            storageLocation = undefined;
            closure_1 = undefined;
            if (clipsSettings.clipsSettings.storageLocation === closure_2_19) {
              if (null != DiscordNativeDefault) {
                if (null != DiscordNativeDefault.app) {
                  c3 = 1;
                  const app2 = DiscordNativeDefault.app;
                  c4 = 3;
                  c5 = 1;
                  const obj4 = { value: app2.getPath("videos"), done: false };
                  return obj4;
                }
              }
            }
          }
        } else if (1 === c4) {
          c3 = 0;
          closure_129_10.error("Failed to resolve videos path for default storage migration", closure_2);
          const app = closure_129_1(closure_129_2[8]).app;
          c4 = 2;
          c5 = 1;
          const obj5 = { value: app.getPath("documents"), done: false };
          return obj5;
        } else {
          if (2 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else {
              storageLocation = value;
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            closure_1 = value;
            obj = closure_129_0(closure_129_2[9]);
            storageLocation = obj.pathJoin(closure_1, closure_129_20);
            c3 = 0;
          }
          closure_129_48.clipsSettings.storageLocation = storageLocation;
          closure_129_55.emitChange();
        }
        c5 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp33) {
        closure_2 = tmp33;
        if (0 === c3) {
          c5 = 3;
          throw tmp33;
        } else {
          c4 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
function getKnownSessions() {
  const items = [];
  if (null != session) {
    items.push(session);
  }
  const tmp3 = null != c35 && c35 !== session;
  if (tmp3) {
    items.push(c35);
  }
  return items;
}
function getGameApplicationIds(game) {
  let items1;
  let closure_0 = game;
  if (null != game.processGame) {
    const items = [game.id, game.processGame.id];
    items1 = items;
  } else {
    items1 = [game.id];
  }
  return items1.filter((item) => null != item || null == game.id);
}
function getGameExitRevision(game) {
  let items1;
  const _Math = Math;
  let closure_0 = game;
  if (null != game.processGame) {
    const items = [game.id, game.processGame.id];
    items1 = items;
  } else {
    items1 = [game.id];
  }
  const found = items1.filter((item) => null != item || null == game.id);
  const items2 = [
    0,
    ...found.map((item) => {
      let num = map1.get(item);
      if (num == null) {
        num = 0;
      }
      return num;
    })
  ];
  return max.apply(items2);
}
function recordPOVMatches(arg0, arg1) {
  let flag = false;
  const iter = arg0[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    let iter2 = arg1[Symbol.iterator]();
    let nextResult1 = iter2.next();
    while (iter2 !== undefined) {
      let tmp8 = nextResult1;
      obj = clipPOVOverlap;
      if (null != obj.getClipPOVOverlapMilliseconds(tmp3, nextResult1)) {
        set = map5.set;
        let attachmentId = tmp3.attachmentId;
        let items1 = map5.get(tmp3.attachmentId);
        if (items1 == null) {
          items1 = [];
        }
        let items = [];
        items[HermesBuiltin.arraySpread(items, items1, 0)] = tmp8;
        let result = set(attachmentId, items);
        flag = true;
      }
      continue;
    }
    continue;
  }
  return flag;
}
function trackClipMessage(message) {
  function getClipPOVReferences(message, found) {
    const items = [];
    const iter = found[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp2 = nextResult;
      obj = clipPOVOverlap;
      let clipAttachmentPOVWindow = obj.getClipAttachmentPOVWindow(nextResult);
      if (null != clipAttachmentPOVWindow) {
        let obj3 = { attachmentId: tmp2.id };
        let push = items.push;
        let merged = Object.assign(tmp6);
        ({ id: obj2.messageId, channel_id: obj2.channelId } = message);
        let arr = push(obj3);
      }
      continue;
    }
    return items;
  }
  obj = DistributedClipsExperimentDefault;
  if (obj.getConfig({ location: "trackClipMessage" }).enableDistributedClips) {
    let tmp2 = message;
    const attachments = message.attachments;
    let tmp3 = null;
    let found;
    if (attachments != null) {
      found = attachments.filter((flags) => {
        let num = flags.flags;
        const hasFlag = FlagUtils.hasFlag;
        FlagUtils;
        if (num == null) {
          num = 0;
        }
        return hasFlag(num, constants.IS_CLIP);
      });
    }
    if (found == null) {
      found = [];
    }
    let num = 0;
    if (0 === found.length) {
      return false;
    } else {
      obj2 = map6;
      if (map6.has(message.id)) {
        return false;
      } else {
        let tmp4 = getClipPOVReferences(message, found);
        const result = obj2.set(message.id, tmp4);
        const message_reference = message.message_reference;
        let message_id;
        if (message_reference != null) {
          message_id = message_reference.message_id;
        }
        let message_id1;
        if (null != message_id) {
          if (null == message_reference.type) {
            message_id1 = message_reference.message_id;
          } else {
            let tmp8 = closure_16;
          }
        }
        let flag2 = null != message_id1;
        if (flag2) {
          const author = message.author;
          let id;
          if (author != null) {
            id = author.id;
          }
          let tmp10 = AuthenticationStore;
          flag2 = id === AuthenticationStore.getId();
        }
        if (flag2) {
          flag2 = !set1.has(message_id1);
        }
        if (flag2) {
          set1.add(message_id1);
          flag2 = true;
        }
        let flag3 = false;
        if (null != message_id1) {
          let items1 = obj2.get(message_id1);
          const tmp14 = recordPOVMatches;
          if (items1 == null) {
            items1 = [];
          }
          set = map7.set;
          const tmp14Result = tmp14(items1, tmp4);
          let value3 = map7.get(message_id1);
          if (value3 == null) {
            value3 = [];
          }
          let items = [];
          HermesBuiltin.arraySpread(items, tmp4, HermesBuiltin.arraySpread(items, value3, 0));
          const result1 = set(message_id1, items);
          flag3 = tmp14Result;
        }
        let value4 = map7.get(message.id);
        const tmp23 = recordPOVMatches;
        if (value4 == null) {
          value4 = [];
        }
        const tmp25 = tmp23(tmp4, value4) || flag3 || flag2;
        return tmp25;
      }
    }
  } else {
    return false;
  }
}
({ CLIPS_HARDWARE_CLASSIFICATION_VERSION: metroImportDefault, ClipSaveTypes: metroImportAll, ClipsUserEducationType: c9, ClipsLogger: c10, MAX_SIMULTANEOUS_SAVE_CLIP_OPERATIONS: unpackModuleId, ClipsHardwareClassification: closure_12, ClipsSaveNoOpReason: map1, ClipsEnabledSettingsSource: closure_14, ClipsAutoDeleteScope, ClipsLengthSettings, DEFAULT_CLIPS_AUTO_DELETE_DAYS, DEFAULT_CLIPS_BITRATE_PERCENT } = ClipsConstants);
({ MessageAttachmentFlags: closure_15, MessageReferenceTypes: closure_16, VoiceFlags: closure_17 } = Constants);
const ApplicationStreamFPS = StreamSettingsConstants.ApplicationStreamFPS;
let c19 = "default";
let c20 = "Discord Clips";
let closure_21 = {};
const authStore5 = {};
let closure_23 = [];
let closure_24 = 0;
let c25 = null;
let session = null;
let sum = 0;
const ApplicationStreamResolutions = StreamSettingsConstants.ApplicationStreamResolutions;
let weakMap = new WeakMap();
const map = new Map();
map1 = new Map();
const map2 = new Map();
const map3 = new Map();
const map4 = new Map();
let closure_34 = [];
let c35 = null;
let closure_36 = {};
let c37 = null;
let set = new Set();
let _Set1 = set;
let enabled = false;
let c40 = false;
const set1 = new Set();
const map5 = new Map();
const map6 = new Map();
const map7 = new Map();
let closure_45 = [];
obj = { clipsEnabled: false, storageLocation: "default", clipsQuality: { resolution: ApplicationStreamResolutions.RESOLUTION_1080, frameRate: ApplicationStreamFPS.FPS_60, bitratePercent: DEFAULT_CLIPS_BITRATE_PERCENT }, clipsLength: ClipsLengthSettings.SECONDS_30, remindersEnabled: true, decoupledClipsEnabled: false, maxAutoClips: 20, clipSignals: { enableDistributedSignals: true, enableGameSignals: true }, debugTooltipsEnabled: false, enableAutoclipping: "formatToPlainString", showPovClipsInGallery: null, autoDeleteEnabled: null, autoDeleteScope: ClipsAutoDeleteScope.AUTO, autoDeleteAfterDays: DEFAULT_CLIPS_AUTO_DELETE_DAYS };
let obj2 = { lastShownAt: null, dontShowAgain: false };
let obj3 = { clipsSettings: obj, hardwareClassification: null, hardwareClassificationVersion: 0, clipsDefaultSettingsState: ClipsDefaultSettingsUtils.INITIAL_CLIPS_DEFAULT_SETTINGS_STATE, hasAutoEnabledClipsForHardware: false, newClipIds: [], hasClips: false, hasTakenDecoupledClip: false, clipsEducationState: { dismissedAt: null, numberOfGamesLaunchedSinceDismissal: 0, numberOfTimesDismissed: 0 }, largeLibraryPromptState: obj2 };
obj = obj3;
const DeviceSettingsStore = get_initializedDefault.DeviceSettingsStore;
class ClipsStoreClass extends DeviceSettingsStore {
  initialize(arg0) {
    function migrateDefaultStorage() {
      return obj(...arguments);
    }
    if (null != arg0) {
      obj = arg0;
    }
    migrateDefaultStorage();
    this.waitFor(RunningGameStore);
  }
  getClips() {
    return closure_21;
  }
  getClipById(arg0) {
    return closure_21[arg0];
  }
  getClipByRemoteId(arg0) {
    if (null != closure_22[arg0]) {
      return closure_21[closure_22[arg0]];
    }
  }
  getClipCandidates() {
    const items = [];
    if (null != session) {
      items.push(session);
    }
    const tmp3 = null != c35 && c35 !== session;
    if (tmp3) {
      items.push(c35);
    }
    return items.flatMap((candidates) => candidates.candidates);
  }
  getPendingMontageClips() {
    return closure_23;
  }
  getUserAgnosticState() {
    return obj;
  }
  getSettings() {
    return obj.clipsSettings;
  }
  getLargeLibraryPromptState() {
    return obj.largeLibraryPromptState;
  }
  getEnableAutoclipping() {
    enabled = obj.clipsSettings.enableAutoclipping;
    if (enabled == null) {
      enabled = obj.clipsDefaultSettingsState.enableAutoclipping;
    }
    if (enabled == null) {
      const AutoclippingDefaultOverrideExperiment = AutoclippingDefaultOverrideExperiment2.AutoclippingDefaultOverrideExperiment;
      enabled = AutoclippingDefaultOverrideExperiment.getConfig({ location: "getAutoclippingDefault" }).enabled;
    }
    return enabled;
  }
  hasUserSetAutoclippingSettings() {
    return null != obj.clipsSettings.enableAutoclipping;
  }
  getLastClipsSession() {
    return c35;
  }
  getActiveClipsSession() {
    return session;
  }
  devSetLastClipsSession(arg0) {
    let c35 = arg0;
    this.emitChange();
  }
  getGameClipIds(pid) {
    let value = null;
    if (null != pid) {
      value = map2.get(pid.pid);
    }
    require = value;
    if (null != value) {
      if (!value.dismissed) {
        const value2 = map3.get(value.game.pid);
        revision = undefined;
        obj = map3;
        if (value2 != null) {
          revision = value2.revision;
        }
        if (revision === revision) {
          return value2.clipIds;
        } else {
          let items1;
          const game = value.game;
          if (null != game.processGame) {
            const items = [game.id, game.processGame.id];
            items1 = items;
          } else {
            items1 = [game.id];
          }
          let closure_1 = items1.filter((item) => null != item || null == game.id);
          const _Object = Object;
          const values = Object.values(closure_21);
          const found = values.filter((applicationId) => {
            let hasItem = closure_1.includes(applicationId.applicationId);
            if (hasItem) {
              let num = map.get(applicationId.id);
              if (num == null) {
                num = 0;
              }
              hasItem = num > require.after;
            }
            return hasItem;
          });
          const mapped = found.map((id) => id.id);
          obj2 = { revision, clipIds: mapped };
          const result = obj.set(value.game.pid, obj2);
          return mapped;
        }
      }
    }
    return closure_34;
  }
  devSetGameClips(game, clips) {
    obj = DispatcherDefault;
    obj2 = { type: "CLIPS_DEV_SET_GAME_CLIPS", game, clips };
    obj.dispatch(obj2);
  }
  getClipsWarningShown(channelId) {
    return c25 === channelId;
  }
  getHardwareClassification() {
    return obj.hardwareClassification;
  }
  getHardwareClassificationVersion() {
    return obj.hardwareClassificationVersion;
  }
  getClipsDefaultSettingsState() {
    return obj.clipsDefaultSettingsState;
  }
  hasFinishedApplyingDefaultSettings() {
    return c40;
  }
  getIsAtMaxSaveClipOperations() {
    return closure_24 >= unpackModuleId;
  }
  getLastClipsError() {
    return c37;
  }
  isClipsEnabledForUser(userId) {
    let flag;
    if (closure_36[userId] != null) {
      flag = tmp.clipsEnabled;
    }
    if (flag == null) {
      flag = false;
    }
    return flag;
  }
  isVoiceRecordingAllowedForUser(arg0) {
    let flag;
    if (closure_36[arg0] != null) {
      flag = tmp.allowVoiceRecording;
    }
    if (flag == null) {
      flag = false;
    }
    return flag;
  }
  hasClips() {
    return obj.hasClips;
  }
  hasTakenDecoupledClip() {
    return obj.hasTakenDecoupledClip;
  }
  canShowReminders() {
    return obj.clipsSettings.remindersEnabled;
  }
  getNewClipIds() {
    return obj.newClipIds;
  }
  isClipExporting(arg0) {
    return _Set1.has(arg0);
  }
  getExportingClipIds() {
    return _Set1;
  }
  isAutoStashEnabled() {
    return enabled;
  }
  hasRepliedWithClip(arg0) {
    return set1.has(arg0);
  }
  getMatchingPOVReferences(arg0) {
    let value = map5.get(arg0);
    if (value == null) {
      value = closure_45;
    }
    return value;
  }
}
const prototype = ClipsStoreClass.prototype;
ClipsStoreClass.displayName = "ClipsStore";
ClipsStoreClass.persistKey = "ClipsStore";
let items = [
  (arg0) => {
    let clipsSettings = arg0;
    if (null == arg0) {
      clipsSettings = obj;
    }
    return { clipsSettings, newClipsCount: 0 };
  },
  (clipsSettings) => {
    obj = {};
    const merged = Object.assign(obj);
    const merged1 = Object.assign(clipsSettings.clipsSettings);
    obj2 = { clipsSettings: obj };
    const merged2 = Object.assign(clipsSettings);
    return obj2;
  },
  (newClipIds) => {
    obj = { newClipIds };
    const merged = Object.assign(newClipIds);
    newClipIds = newClipIds.newClipIds;
    if (newClipIds == null) {
      newClipIds = [];
    }
    return obj;
  },
  (hardwareClassification) => {
    let num;
    let prop;
    obj = { hardwareClassification: prop, hardwareClassificationVersion: num };
    const merged = Object.assign(hardwareClassification);
    prop = hardwareClassification.hardwareClassification;
    if (prop == null) {
      prop = null;
    }
    num = hardwareClassification.hardwareClassificationVersion;
    if (num == null) {
      num = 0;
    }
    return obj;
  },
  (hasClips) => {
    let flag;
    obj = { hasClips: flag };
    const merged = Object.assign(hasClips);
    flag = hasClips.hasClips;
    if (flag == null) {
      flag = false;
    }
    return obj;
  },
  (clipsSettings) => {
    obj = { clipsSettings: obj2 };
    const merged = Object.assign(clipsSettings);
    obj2 = { decoupledClipsEnabled: obj.decoupledClipsEnabled };
    const merged1 = Object.assign(clipsSettings.clipsSettings);
    return obj;
  },
  (arg0) => arg0,
  (arg0) => arg0,
  (newClipIds) => {
    obj = { newClipIds, newClipIDs: undefined };
    const merged = Object.assign(newClipIds);
    newClipIds = newClipIds.newClipIds;
    if (newClipIds == null) {
      newClipIds = [];
    }
    return obj;
  },
  (clipsSettings) => {
    obj = {};
    const merged = Object.assign(clipsSettings);
    obj2 = {};
    const merged1 = Object.assign(clipsSettings.clipsSettings);
    if (typeof clipsSettings.clipsSettings.clipsQuality !== "number") {
      let clipsQuality;
      if (null != clipsSettings.clipsSettings.clipsQuality) {
        clipsQuality = clipsSettings.clipsSettings.clipsQuality;
      }
      obj2.clipsQuality = clipsQuality;
      obj.clipsSettings = obj2;
      return obj;
    }
    clipsQuality = obj.clipsQuality;
  },
  (clipsSettings) => {
    let remindersEnabled;
    obj = { clipsSettings: obj2 };
    const merged = Object.assign(clipsSettings);
    obj2 = { remindersEnabled };
    const merged1 = Object.assign(clipsSettings.clipsSettings);
    remindersEnabled = clipsSettings.clipsSettings.remindersEnabled;
    if (remindersEnabled == null) {
      remindersEnabled = obj.remindersEnabled;
    }
    return obj;
  },
  (arg0) => {
    obj = { hasTakenDecoupledClip: false, clipsEducationState: { dismissedAt: null, numberOfGamesLaunchedSinceDismissal: 0, numberOfTimesDismissed: 0 } };
    const merged = Object.assign(arg0);
    return obj;
  },
  (clipsSettings) => {
    let clipSignals;
    let maxAutoClips;
    obj = { clipsSettings: obj2 };
    const merged = Object.assign(clipsSettings);
    obj2 = { maxAutoClips, clipSignals };
    const merged1 = Object.assign(clipsSettings.clipsSettings);
    maxAutoClips = clipsSettings.clipsSettings.maxAutoClips;
    if (maxAutoClips == null) {
      maxAutoClips = obj.maxAutoClips;
    }
    clipSignals = clipsSettings.clipsSettings.clipSignals;
    if (clipSignals == null) {
      clipSignals = obj.clipSignals;
    }
    return obj;
  },
  (clipsSettings) => {
    obj = { clipsSettings: obj2 };
    const merged = Object.assign(clipsSettings);
    obj2 = {};
    const merged1 = Object.assign(clipsSettings.clipsSettings);
    return obj;
  },
  (clipsSettings) => {
    let enableAutoclipping;
    obj = { clipsSettings: obj2 };
    const merged = Object.assign(clipsSettings);
    obj2 = { enableAutoclipping };
    const merged1 = Object.assign(clipsSettings.clipsSettings);
    enableAutoclipping = clipsSettings.clipsSettings.enableAutoclipping;
    if (enableAutoclipping == null) {
      enableAutoclipping = obj.enableAutoclipping;
    }
    return obj;
  },
  (clipsSettings) => {
    let showPovClipsInGallery;
    obj = { clipsSettings: obj2 };
    const merged = Object.assign(clipsSettings);
    obj2 = { showPovClipsInGallery };
    const merged1 = Object.assign(clipsSettings.clipsSettings);
    showPovClipsInGallery = clipsSettings.clipsSettings.showPovClipsInGallery;
    if (showPovClipsInGallery == null) {
      showPovClipsInGallery = obj.showPovClipsInGallery;
    }
    return obj;
  },
  (clipsSettings) => {
    let bitratePercent;
    let obj3;
    obj = { clipsSettings: obj2 };
    const merged = Object.assign(clipsSettings);
    obj2 = { clipsQuality: obj3 };
    const merged1 = Object.assign(clipsSettings.clipsSettings);
    obj3 = { bitratePercent };
    const merged2 = Object.assign(clipsSettings.clipsSettings.clipsQuality);
    bitratePercent = clipsSettings.clipsSettings.clipsQuality.bitratePercent;
    if (bitratePercent == null) {
      bitratePercent = obj.clipsQuality.bitratePercent;
    }
    return obj;
  },
  (clipsSettings) => {
    obj = { clipsSettings: obj2 };
    const merged = Object.assign(clipsSettings);
    obj2 = { clipsEnabled: clipsSettings.clipsSettings.clipsEnabled && clipsSettings.clipsSettings.decoupledClipsEnabled, decoupledClipsEnabled: clipsSettings.clipsSettings.clipsEnabled && clipsSettings.clipsSettings.decoupledClipsEnabled };
    const merged1 = Object.assign(clipsSettings.clipsSettings);
    return obj;
  },
  (arg0) => arg0,
  (clipsSettings) => {
    let obj3;
    let tmp2 = clipsSettings;
    if (clipsSettings.clipsSettings.clipsQuality.frameRate === ApplicationStreamFPS.FPS_15) {
      obj = { clipsSettings: obj2 };
      const merged = Object.assign(clipsSettings);
      obj2 = { clipsQuality: obj3 };
      const merged1 = Object.assign(clipsSettings.clipsSettings);
      obj3 = { frameRate: tmp.FPS_30 };
      const merged2 = Object.assign(clipsSettings.clipsSettings.clipsQuality);
      tmp2 = obj;
    }
    return tmp2;
  },
  (clipsDefaultSettingsState) => {
    let INITIAL_CLIPS_DEFAULT_SETTINGS_STATE;
    obj = { clipsDefaultSettingsState: INITIAL_CLIPS_DEFAULT_SETTINGS_STATE };
    const merged = Object.assign(clipsDefaultSettingsState);
    INITIAL_CLIPS_DEFAULT_SETTINGS_STATE = clipsDefaultSettingsState.clipsDefaultSettingsState;
    if (INITIAL_CLIPS_DEFAULT_SETTINGS_STATE == null) {
      INITIAL_CLIPS_DEFAULT_SETTINGS_STATE = ClipsDefaultSettingsUtils.INITIAL_CLIPS_DEFAULT_SETTINGS_STATE;
    }
    return obj;
  },
  (hardwareClassification) => {
    let tmp2;
    hardwareClassification = hardwareClassification.hardwareClassification;
    obj = { hasAutoEnabledClipsForHardware: tmp2 };
    const merged = Object.assign(hardwareClassification);
    tmp2 = hardwareClassification === constants2.MEETS_AUTO_ENABLE;
    if (!tmp2) {
      let tmp3 = hardwareClassification === constants2.MEETS_MINIMUM;
      if (tmp3) {
        tmp3 = hardwareClassification.hasClips || hardwareClassification.hasTakenDecoupledClip;
      }
      tmp2 = tmp3;
    }
    return obj;
  },
  (clipsSettings) => {
    let autoDeleteAfterDays;
    let autoDeleteEnabled;
    let autoDeleteScope;
    obj = { clipsSettings: obj2 };
    const merged = Object.assign(clipsSettings);
    obj2 = { autoDeleteEnabled, autoDeleteScope, autoDeleteAfterDays };
    const merged1 = Object.assign(clipsSettings.clipsSettings);
    autoDeleteEnabled = clipsSettings.clipsSettings.autoDeleteEnabled;
    if (autoDeleteEnabled == null) {
      autoDeleteEnabled = obj.autoDeleteEnabled;
    }
    autoDeleteScope = clipsSettings.clipsSettings.autoDeleteScope;
    if (autoDeleteScope == null) {
      autoDeleteScope = obj.autoDeleteScope;
    }
    autoDeleteAfterDays = clipsSettings.clipsSettings.autoDeleteAfterDays;
    if (autoDeleteAfterDays == null) {
      autoDeleteAfterDays = obj.autoDeleteAfterDays;
    }
    return obj;
  },
  (largeLibraryPromptState) => {
    obj = { largeLibraryPromptState };
    const merged = Object.assign(largeLibraryPromptState);
    largeLibraryPromptState = largeLibraryPromptState.largeLibraryPromptState;
    if (largeLibraryPromptState == null) {
      largeLibraryPromptState = obj2;
    }
    return obj;
  }
];
ClipsStoreClass.migrations = items;
let obj4 = {
  CLIPS_SETTINGS_UPDATE: function handleSettingsUpdate(settings) {
    let clipsDefaultSettingsState;
    let obj3;
    settings = settings.settings;
    if (null != settings.clipsEnabled) {
      obj = { clipsEnabledSource: constants4.USER };
      const merged = Object.assign(obj.clipsDefaultSettingsState);
      clipsDefaultSettingsState = obj;
    } else {
      clipsDefaultSettingsState = obj.clipsDefaultSettingsState;
    }
    obj2 = { clipsSettings: obj3, clipsDefaultSettingsState };
    const merged1 = Object.assign(obj);
    obj3 = {};
    const merged2 = Object.assign(obj.clipsSettings);
    const merged3 = Object.assign(settings);
    obj = obj2;
  },
  CLIPS_DEV_SET_GAME_CLIPS: function handleDevSetGameClips(arg0) {
    let after;
    let clips;
    let game;
    ({ game, clips } = arg0);
    const pid = game.pid;
    obj = { dismissed: false, after, game };
    set = map2.set;
    const merged = Object.assign(map2.get(game.pid));
    const value = map2.get(game.pid);
    after = undefined;
    if (value != null) {
      after = value.after;
    }
    if (after == null) {
      after = getGameExitRevision(game);
    }
    const result = set(pid, obj);
    map3.delete(game.pid);
    for (const item10031 of clips) {
      obj2 = map;
      let tmp8 = item10031;
      if (!map.has(item10031.id)) {
        let sum = sum + 1;
        let result1 = obj2.set(tmp8.id, sum);
      }
      continue;
    }
  },
  CLIPS_DISMISS_QUICK_BAR: function handleDismissQuickBar(pid) {
    const value = map2.get(pid.pid);
    if (null != value) {
      if (!value.dismissed) {
        value.dismissed = true;
      }
    }
    return false;
  },
  CLIPS_SAVE_CLIP: function handleSaveClip(arg0) {
    let clip;
    let items;
    let sum;
    ({ clip, session } = arg0);
    closure_24 = Math.max(closure_24 - 1, 0);
    sum = sum + 1;
    const tmp2 = map;
    if (!map.has(clip.id)) {
      let value = null;
      const id = clip.id;
      set = tmp2.set;
      if (null != session) {
        value = weakMap.get(session);
      }
      if (value == null) {
        value = sum;
      }
      const result = set(id, value);
    }
    if (null != session) {
      session.recordSavedClip(clip);
      let hasClips = session.hasClips;
      if (hasClips) {
        hasClips = null == _null || _null.startedAt <= session.startedAt;
        const tmp9 = null == _null || _null.startedAt <= session.startedAt;
      }
      if (hasClips) {
        _null = session;
      }
    }
    if (!clip.isCandidate) {
      obj = { newClipIds: items, hasClips: true };
      const merged = Object.assign(obj);
      let newClipIds = obj.newClipIds;
      if (newClipIds == null) {
        newClipIds = [];
      }
      items = [];
      items[HermesBuiltin.arraySpread(items, newClipIds, 0)] = clip.id;
      closure_21[clip.id] = clip;
      if (null != clip.remoteClipId) {
        closure_22[clip.remoteClipId] = clip.id;
      }
    }
  },
  CLIPS_PROMOTE_CLIP_CANDIDATE: function handlePromoteClipCandidate(arg0) {
    let clip;
    let items;
    let sum;
    ({ clip, session } = arg0);
    sum = sum + 1;
    const tmp2 = map;
    if (!map.has(clip.id)) {
      let value = null;
      const id = clip.id;
      set = tmp2.set;
      if (null != session) {
        value = weakMap.get(session);
      }
      if (value == null) {
        value = sum;
      }
      const result = set(id, value);
    }
    if (null != session) {
      session.recordPromotedClip(clip);
      let hasClips = session.hasClips;
      if (hasClips) {
        hasClips = null == _null || _null.startedAt <= session.startedAt;
        const tmp9 = null == _null || _null.startedAt <= session.startedAt;
      }
      if (hasClips) {
        _null = session;
      }
    }
    obj = { newClipIds: items, hasClips: true };
    const merged = Object.assign(obj);
    let newClipIds = obj.newClipIds;
    if (newClipIds == null) {
      newClipIds = [];
    }
    items = [];
    items[HermesBuiltin.arraySpread(items, newClipIds, 0)] = clip.id;
    closure_21[clip.id] = clip;
  },
  CLIPS_SAVE_CLIP_START: function handleSaveClipStart(arg0) {
    closure_24 = closure_24 + 1;
    let hasTakenDecoupledClip = obj.hasTakenDecoupledClip;
    const tmp2 = obj;
    if (!hasTakenDecoupledClip) {
      hasTakenDecoupledClip = tmp === metroImportAll.DECOUPLED;
    }
    tmp2.hasTakenDecoupledClip = hasTakenDecoupledClip;
  },
  CLIPS_SAVE_CLIP_ERROR: function handleSaveClipError() {
    closure_24 = Math.max(closure_24 - 1, 0);
  },
  CLIPS_SAVE_CLIP_NO_OP: function handleSaveClipNoOp(reason) {
    reason = reason.reason;
    const tmp2 = reason !== map1.BUFFER_WARMING_UP && reason !== map1.BRIDGE_SHUTDOWN && reason !== map1.INSUFFICIENT_DISK_SPACE;
    if (!tmp2) {
      const _Math = Math;
      closure_24 = Math.max(closure_24 - 1, 0);
    }
  },
  CLIPS_CLEAR_LAST_CLIPS_SESSION: function handleClearLastClipsSession() {
    if (null == c35) {
      return false;
    } else {
      c35 = null;
    }
  },
  CLIPS_SESSION_START: function handleClipsSessionStart(session) {
    let sum;
    session = session.session;
    obj = session;
    if (session != null) {
      obj.end();
    }
    sum = sum + 1;
    const result = weakMap.set(session, sum);
  },
  CLIPS_SESSION_STOP: function handleClipsSessionStop() {
    if (null == session) {
      return false;
    } else {
      session.end();
      session = null;
    }
  },
  CLIPS_CLEAR_NEW_CLIP_IDS: function clearNewClipIds() {
    obj.newClipIds = [];
  },
  CLIPS_REMOVE_SINGLE_NEW_CLIP_ID: function removeSingleNewClipId(clipId) {
    clipId = clipId.clipId;
    const newClipIds = obj.newClipIds;
    obj.newClipIds = newClipIds.filter((item) => item !== clipId);
  },
  CLIPS_LOAD_DIRECTORY_SUCCESS: function handleClipsDirectoryLoaded(arg0) {
    let sum;
    sum = sum + 1;
    closure_21 = {};
    const iter = arg0.clips[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp2 = nextResult;
      if (!nextResult.isCandidate) {
        closure_21[tmp2.id] = tmp2;
        if (null != tmp2.remoteClipId) {
          closure_22[tmp2.remoteClipId] = tmp2.id;
        }
      }
      continue;
    }
    obj.hasClips = Object.keys(closure_21).length > 0;
  },
  CLIPS_DELETE_CLIP: function handleClipsDelete(id) {
    let sum;
    sum = sum + 1;
    map.delete(id.id);
    const tmp3 = getKnownSessions();
    for (const item10017 of tmp3) {
      let removeClipResult = item10017.removeClip(id.id, id.source);
      continue;
    }
    delete closure_21[id.id];
    let remoteClipId;
    if (closure_21[id.id] != null) {
      remoteClipId = tmp2.remoteClipId;
    }
    if (null != remoteClipId) {
      delete closure_22[closure_21[id.id].remoteClipId];
    }
    obj.hasClips = Object.keys(closure_21).length > 0;
  },
  CLIPS_UPDATE_METADATA: function handleClipMetadataUpdate(clip) {
    let sum;
    clip = clip.clip;
    sum = sum + 1;
    if (clip.isCandidate) {
      return false;
    } else {
      closure_21[clip.id] = clip;
      if (null != clip.remoteClipId) {
        closure_22[clip.remoteClipId] = clip.id;
      }
    }
  },
  RTC_CONNECTION_FLAGS: function handleRTCConnectionFlagsUpdate(userId) {
    let obj3;
    userId = userId.userId;
    obj = { clipsEnabled: obj2.hasFlag(userId.flags, constants6.CLIPS_ENABLED), allowVoiceRecording: obj3.hasFlag(userId.flags, constants6.ALLOW_VOICE_RECORDING) };
    obj2 = FlagUtils;
    closure_36[userId] = obj;
    obj3 = FlagUtils;
  },
  CLIPS_SHOW_CALL_WARNING: function handleShowCallWarning(channelId) {
    channelId = channelId.channelId;
  },
  VOICE_CHANNEL_SELECT: function handleVoiceChannelSelect(channelId) {
    if (channelId.channelId !== c25) {
      c25 = null;
    }
  },
  CLIPS_APPLY_DEFAULT_SETTINGS: function handleApplyDefaultSettings(arg0) {
    let classification;
    let clipsEnabled;
    let decision;
    let defaultState;
    let obj4;
    ({ classification, decision } = arg0);
    let MEETS_AUTO_ENABLE = obj.hardwareClassification;
    obj.hardwareClassificationVersion = metroImportDefault;
    obj.hardwareClassification = classification;
    const tmp = obj.clipsDefaultSettingsState.clipsEnabledSource === constants4.UNSET && classification === constants2.MEETS_AUTO_ENABLE && !obj.hasAutoEnabledClipsForHardware;
    const tmp4 = tmp && !obj.clipsSettings.clipsEnabled;
    if (tmp) {
      obj = { clipsEnabled: true, clipsSettings: obj, hasAutoEnabledClipsForHardware: true };
      const merged = Object.assign(obj.clipsSettings);
    }
    if (null != decision) {
      obj2 = { defaultState: obj.clipsDefaultSettingsState, clipsEnabled: obj.clipsSettings.clipsEnabled, decision, previousHardwareClassification: MEETS_AUTO_ENABLE };
      const applyClipsDefaultSettingsDecision = ClipsDefaultSettingsUtils.applyClipsDefaultSettingsDecision;
      ClipsDefaultSettingsUtils;
      if (tmp4) {
        MEETS_AUTO_ENABLE = constants2.MEETS_AUTO_ENABLE;
      }
      const result = applyClipsDefaultSettingsDecision(obj2);
      const obj3 = { clipsSettings: obj4, clipsDefaultSettingsState: defaultState };
      ({ clipsEnabled, defaultState } = result);
      const merged1 = Object.assign(obj);
      obj4 = { clipsEnabled };
      const merged2 = Object.assign(obj.clipsSettings);
      obj = obj3;
    }
  },
  CLIPS_APPLY_DEFAULT_SETTINGS_COMPLETE: function handleApplyDefaultSettingsComplete() {
    const tmp = c40;
    if (tmp) {
      return false;
    } else {
      c40 = true;
    }
  },
  CLIPS_INIT: function handleClipsInit() {
    c37 = null;
  },
  CLIPS_INIT_FAILURE: function handleClipsInitFailure(errMsg) {
    errMsg = errMsg.errMsg;
  },
  CLIPS_DISMISS_EDUCATION: function handleDismissClipsEducation(educationType) {
    educationType = educationType.educationType;
    if (_Error.Error === educationType) {
      c37 = null;
    } else if (_Error.Disabled === educationType) {
      const _Date = Date;
      obj.clipsEducationState.dismissedAt = Date.now();
      obj.clipsEducationState.numberOfGamesLaunchedSinceDismissal = 0;
      const clipsEducationState = obj.clipsEducationState;
      clipsEducationState.numberOfTimesDismissed = clipsEducationState.numberOfTimesDismissed + 1;
    }
  },
  CLIPS_LARGE_LIBRARY_PROMPT_SHOWN: function handleLargeLibraryPromptShown() {
    obj = { largeLibraryPromptState: obj2 };
    const merged = Object.assign(obj);
    obj2 = { lastShownAt: Date.now() };
    const merged1 = Object.assign(obj.largeLibraryPromptState);
  },
  CLIPS_LARGE_LIBRARY_PROMPT_DONT_SHOW_AGAIN: function handleLargeLibraryPromptDontShowAgain() {
    if (obj.largeLibraryPromptState.dontShowAgain) {
      return false;
    } else {
      obj = { largeLibraryPromptState: obj2 };
      const merged = Object.assign(obj);
      obj2 = { dontShowAgain: true };
      const merged1 = Object.assign(obj.largeLibraryPromptState);
    }
  },
  RUNNING_GAMES_CHANGE: function handleRunningGamesChange(games) {
    games = games.games;
    let game;
    const added = games.added;
    map3.clear();
    new Map();
    function _loop(arg0) {
      let closure_0 = arg0;
      if (games.some((pid) => pid.pid === closure_0)) {
        return 1;
      } else {
        const tmp3 = getGameApplicationIds(game.game);
        for (const item10014 of tmp3) {
          let sum = sum + 1;
          let result = map1.set(item10014, sum);
          continue;
        }
        const result1 = map4.set(arg0, game);
        map2.delete(arg0);
      }
    }
    let tmp3 = map2;
    const tmp4 = map2[Symbol.iterator]();
    while (tmp4 !== undefined) {
      let tmp6 = _slicedToArray;
      let tmp7 = _slicedToArray(tmp5, 2);
      game = tmp7[1];
      let _loopResult = _loop(tmp7[0]);
      continue;
    }
    const iter = games[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp10 = nextResult;
      obj2 = map2;
      let value = map2.get(nextResult.pid);
      if (value == null) {
        value = obj.get(tmp10.pid);
      }
      if (value == null) {
        let obj3 = { after: getGameExitRevision(tmp10), game: tmp10 };
        value = obj3;
      }
      value.game = tmp10;
      let result = obj2.set(tmp10.pid, value);
      continue;
    }
    if (added.length > 0) {
      const clipsEducationState = obj.clipsEducationState;
      clipsEducationState.numberOfGamesLaunchedSinceDismissal = clipsEducationState.numberOfGamesLaunchedSinceDismissal + 1;
    }
  },
  CLIPS_SET_EXPORTING: function handleSetExporting(clipIds) {
    clipIds = clipIds.clipIds;
    const _Set = Set;
    if (clipIds == null) {
      clipIds = [];
    }
    _Set1 = new _Set(clipIds);
  },
  CLIPS_MONTAGE_RENDER_START: function handleMontageRenderStart(clip) {
    clip = clip.clip;
    const items = [clip, ...closure_23.filter((id) => id.id !== clip.id)];
    closure_23 = items;
  },
  CLIPS_MONTAGE_RENDER_DONE: function handleMontageRenderDone(clip) {
    let items;
    let sum;
    clip = clip.clip;
    session = clip.session;
    closure_23 = closure_23.filter((id) => id.id !== clip.id);
    closure_21[clip.id] = clip;
    sum = sum + 1;
    const tmp2 = map;
    if (!map.has(clip.id)) {
      let value = null;
      const id = clip.id;
      set = tmp2.set;
      if (null != session) {
        value = weakMap.get(session);
      }
      if (value == null) {
        value = sum;
      }
      const result = set(id, value);
    }
    if (null != session) {
      session.recordMontageClip(clip);
      let hasClips = session.hasClips;
      if (hasClips) {
        hasClips = null == _null || _null.startedAt <= session.startedAt;
        const tmp9 = null == _null || _null.startedAt <= session.startedAt;
      }
      if (hasClips) {
        _null = session;
      }
    }
    obj = { newClipIds: items, hasClips: true };
    const merged = Object.assign(obj);
    let newClipIds = obj.newClipIds;
    if (newClipIds == null) {
      newClipIds = [];
    }
    items = [];
    items[HermesBuiltin.arraySpread(items, newClipIds, 0)] = clip.id;
  },
  CLIPS_MONTAGE_RENDER_ERROR: function handleMontageRenderError(clipId) {
    clipId = clipId.clipId;
    closure_23 = closure_23.filter((id) => id.id !== clipId);
  },
  CLIPS_SET_AUTO_STASH_ENABLED: function handleSetAutoStashEnabled(enabled) {
    enabled = enabled.enabled;
  },
  MESSAGE_CREATE: function handleMessageCreate(message) {
    return trackClipMessage(message.message);
  },
  LOAD_MESSAGES_SUCCESS: function handleLoadMessagesSuccess(arg0) {
    let flag = false;
    const tmp = arg0.messages[Symbol.iterator]();
    while (tmp !== undefined) {
      let tmp4 = trackClipMessage(tmp2) || flag;
      flag = tmp4;
      continue;
    }
    return flag;
  },
  LOGOUT: function reset() {
    let sum;
    map2.clear();
    map3.clear();
    map4.clear();
    map1.clear();
    map.clear();
    weakMap = new WeakMap();
    sum = sum + 1;
    set1.clear();
    map5.clear();
    map6.clear();
    map7.clear();
    session = null;
    let c35 = null;
    c25 = null;
    closure_36 = {};
    c40 = false;
  }
};
const clipsStoreClass = new ClipsStoreClass(DispatcherDefault, obj4);
let result = size.fileFinishedImporting("modules/clips/ClipsStore.tsx");

export default clipsStoreClass;
export const DEFAULT_STORAGE_SENTINEL = "default";
export const DEFAULT_STORAGE_DIRECTORY = "Discord Clips";
