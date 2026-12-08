// Module ID: 5552
// Function ID: 5553
// Name: SpatialAudioStore
// Dependencies: [1248, 2136, 5399, 5553, 5401, 12, 510, 5554, 1244, 504, 5422, 572, 2]

// Module 5552 (SpatialAudioStore)
import get_initializedDefault from "get initialized" /* 504 */;
import Storage2 from "Storage" /* 510 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import SentryUtilsDefault from "SentryUtils" /* 1244 */;
import SpatialAudioForVoiceExperimentDefault from "SpatialAudioForVoiceExperiment" /* 5554 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1248 */;
import MediaEngineStore from "MediaEngineStore" /* 2136 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5399 */;
import SpatialAudioConstants from "SpatialAudioConstants" /* 5553 */;
import Constants from "Constants" /* 5401 */;
import module_12 from "module_12" /* 12 */;
import size from "module_2" /* 2 */;

let SpatialAudioOverrideSource;
let SpatialAudioStatus;
let c10;
let c9;
let metroImportDefault;
function applyActiveOptions(arg0) {
  let enabled;
  let positioningModel;
  let flag = arg0;
  if (arg0 === undefined) {
    flag = false;
  }
  let isSpatial2;
  obj = SpatialAudioForVoiceExperimentDefault;
  const config = obj.getConfig({ location: "SpatialAudioStore" });
  ({ enabled, positioningModel } = config);
  const merge = module_12.merge;
  module_12;
  const obj2 = module_12;
  const cloneDeepResult = obj2.cloneDeep(DEFAULT_SPATIAL_AUDIO_OPTIONS);
  const mediaEngine = MediaEngineStore.getMediaEngine();
  let str = "";
  if (mediaEngine.getSpatialAudioVersion() >= metroImportDefault) {
    str = positioningModel;
  }
  const obj4 = { positioning: { model: str } };
  const tmpResult = module_12;
  mergeResult = merge(cloneDeepResult, obj4, tmpResult.cloneDeep(isSpatial));
  isSpatial = isSpatial.isSpatial;
  if (isSpatial == null) {
    if (enabled) {
      let enabled2 = obj.enabled;
      if (enabled2 == null) {
        enabled2 = defaultOn;
      }
      enabled = enabled2;
    }
    isSpatial = enabled;
  }
  if (isSpatial) {
    isSpatial = obj3.supports(constants.SPATIAL_AUDIO);
  }
  mergeResult.isSpatial = isSpatial;
  if (!flag) {
    const tmpResult2 = module_12;
    if (tmpResult2.isEqual(mergeResult, mergeResult)) {
      return false;
    }
  }
  isSpatial2 = mergeResult.isSpatial;
  const mediaEngine1 = obj3.getMediaEngine();
  mediaEngine1.setAudioMixerOptions(mergeResult);
  if (!isSpatial2) {
    UNKNOWN = SpatialAudioStatus.UNKNOWN;
  }
  mediaEngine1.eachConnection((setSpatialAudioEnabled) => setSpatialAudioEnabled.setSpatialAudioEnabled(isSpatial2), constants2.DEFAULT);
  const rTCConnection = RTCConnectionStore.getRTCConnection();
  const obj9 = RTCConnectionStore;
  const tmp12 = constants2;
  if (rTCConnection != null) {
    const result = rTCConnection.setSpatialAudioEnabled(isSpatial2);
  }
  const isSpatial3 = mergeResult.isSpatial && UNKNOWN === SpatialAudioStatus.ACTIVE;
  const mediaEngine2 = obj3.getMediaEngine();
  mediaEngine2.eachConnection((setSpatialAudioActive) => setSpatialAudioActive.setSpatialAudioActive(isSpatial), tmp12.DEFAULT);
  const rTCConnection1 = obj9.getRTCConnection();
  if (rTCConnection1 != null) {
    const result1 = rTCConnection1.setSpatialAudioActive(isSpatial3);
  }
  return true;
}
function handleExperimentChange() {
  let enabled = obj.enabled;
  if (enabled == null) {
    enabled = defaultOn;
  }
  obj = SpatialAudioForVoiceExperimentDefault;
  defaultOn = obj.getConfig({ location: "SpatialAudioStore" }).defaultOn;
  let tmp = applyActiveOptions();
  if (!tmp) {
    let enabled2 = obj.enabled;
    if (enabled2 == null) {
      enabled2 = defaultOn;
    }
    tmp = enabled2 !== enabled;
  }
  return tmp;
}
const DEFAULT_SPATIAL_AUDIO_OPTIONS = SpatialAudioConstants.DEFAULT_SPATIAL_AUDIO_OPTIONS;
({ MIN_POSITIONING_SPATIAL_AUDIO_VERSION: metroImportDefault, SpatialAudioOverrideSource } = SpatialAudioConstants);
({ Features: c9, MediaEngineContextTypes: c10, SpatialAudioStatus } = Constants);
let obj = {};
let isSpatial = {};
let source = SpatialAudioOverrideSource.NONE;
let mergeResult = module_12.cloneDeep(DEFAULT_SPATIAL_AUDIO_OPTIONS);
let UNKNOWN = SpatialAudioStatus.UNKNOWN;
const set = new Set();
let defaultOn = false;
const DeviceSettingsStore = get_initializedDefault.DeviceSettingsStore;
class SpatialAudioStore extends DeviceSettingsStore {
  initialize(enabled) {
    const self = this;
    enabled = undefined;
    if (enabled != null) {
      enabled = enabled.enabled;
    }
    let closure_12 = { enabled };
    self.waitFor(ApexExperimentStore, MediaEngineStore, RTCConnectionStore);
    let items = [ApexExperimentStore];
    self.syncWith(items, handleExperimentChange);
    let mediaEngine = MediaEngineStore.getMediaEngine();
    mediaEngine.on(self(5422).MediaEngineEvent.Connection, (setSpatialAudioEnabled) => {
      const result = setSpatialAudioEnabled.setSpatialAudioEnabled(closure_1_15.isSpatial);
      isSpatial = closure_1_15.isSpatial;
      const setSpatialAudioActive = setSpatialAudioEnabled.setSpatialAudioActive;
      if (isSpatial) {
        isSpatial = UNKNOWN === constants.ACTIVE;
      }
      const result1 = setSpatialAudioActive(isSpatial);
    });
    mediaEngine.on(self(5422).MediaEngineEvent.SpatialAudioStatus, (arg0) => {
      let items;
      let mediaEngine1;
      let obj2;
      let obj4;
      let flag = arg0 !== UNKNOWN;
      if (flag) {
        UNKNOWN = arg0;
        isSpatial = mergeResult.isSpatial && UNKNOWN === SpatialAudioStatus.ACTIVE;
        const mediaEngine = MediaEngineStore.getMediaEngine();
        mediaEngine.eachConnection((setSpatialAudioActive) => setSpatialAudioActive.setSpatialAudioActive(isSpatial), constants.DEFAULT);
        const rTCConnection = RTCConnectionStore.getRTCConnection();
        flag = true;
        if (rTCConnection != null) {
          const result = rTCConnection.setSpatialAudioActive(isSpatial);
          flag = true;
        }
      }
      let flag2 = flag;
      if (flag2) {
        if (arg0 !== SpatialAudioStatus.INIT_FAILED) {
          if (arg0 !== SpatialAudioStatus.HRTF_FAILED) {
            flag2 = true;
          }
        }
        flag2 = true;
        const obj3 = set;
        if (!set.has(arg0)) {
          obj3.add(arg0);
          const _HermesInternal = HermesInternal;
          const captureMessage = SentryUtilsDefault.captureMessage;
          obj = { tags: obj2, fingerprint: items, extra: obj4 };
          items = ["spatial-audio-failed", SpatialAudioStatus[arg0]];
          obj2 = { spatialAudioStatus: SpatialAudioStatus[arg0] };
          obj4 = { spatialAudioVersion: mediaEngine1.getSpatialAudioVersion(), positioningModel: mergeResult.positioning.model };
          SentryUtilsDefault;
          const combined = "Spatial audio failed: " + tmp12;
          mediaEngine1 = MediaEngineStore.getMediaEngine();
          captureMessage(combined, obj);
          flag2 = true;
        }
      }
      if (flag2) {
        self.emitChange();
      }
    });
    let obj2 = SpatialAudioForVoiceExperimentDefault;
    defaultOn = obj2.getConfig({ location: "SpatialAudioStore" }).defaultOn;
    applyActiveOptions(true);
  }
  getUserAgnosticState() {
    return obj;
  }
  isSpatialAudioEnabled() {
    let enabled = obj.enabled;
    if (enabled == null) {
      enabled = defaultOn;
    }
    return enabled;
  }
  isSpatialAudioActive() {
    return mergeResult.isSpatial;
  }
  getActiveSpatialAudioOptions() {
    return mergeResult;
  }
  getSpatialAudioOverrides() {
    return isSpatial;
  }
  getSpatialAudioOverrideSource() {
    return source;
  }
  getSpatialAudioStatus() {
    return UNKNOWN;
  }
  getExperimentPositioningModel(arg0) {
    const mediaEngine = MediaEngineStore.getMediaEngine();
    let str = "";
    if (mediaEngine.getSpatialAudioVersion() >= metroImportDefault) {
      str = arg0;
    }
    return str;
  }
}
const prototype = SpatialAudioStore.prototype;
SpatialAudioStore.displayName = "SpatialAudioStore";
SpatialAudioStore.persistKey = "SpatialAudioStore";
let items = [
  function migrateFromMediaEngineStore() {
    const Storage = Storage2.Storage;
    const value = Storage.get("MediaEngineStore");
    let tmp2;
    if (value != null) {
      tmp2 = value[constants2.DEFAULT];
    }
    let num;
    if (tmp2 != null) {
      num = tmp2.audioMixerSettingsVersion;
    }
    if (num == null) {
      num = 0;
    }
    if (num < 3) {
      obj = {};
    } else {
      let enabled;
      if (tmp2 != null) {
        const audioMixerSettings = tmp2.audioMixerSettings;
        if (audioMixerSettings != null) {
          enabled = audioMixerSettings.enabled;
        }
      }
      obj = false === enabled ? { enabled: false } : {};
    }
    return obj;
  }
];
SpatialAudioStore.migrations = items;
obj = {
  POST_CONNECTION_OPEN: function handlePostConnectionOpen() {
    return applyActiveOptions();
  },
  AUDIO_SET_SPATIAL_AUDIO_ENABLED: function handleSetSpatialAudioEnabled(enabled) {
    obj = { enabled };
    enabled = enabled.enabled;
    const merged = Object.assign(obj);
    applyActiveOptions();
  },
  AUDIO_SET_SPATIAL_AUDIO_OVERRIDES: function handleSetSpatialAudioOverrides(overrides) {
    overrides = overrides.overrides;
    obj = module_12;
    if (obj.isEmpty(overrides.overrides)) {
      source = SpatialAudioOverrideSource.NONE;
    } else {
      source = overrides.source;
    }
    applyActiveOptions();
  },
  VOICE_CHANNEL_SELECT: function handleVoiceChannelSelect(channelId) {
    let tmp = null == channelId.channelId;
    if (tmp) {
      UNKNOWN = SpatialAudioStatus.UNKNOWN;
      let flag = UNKNOWN !== UNKNOWN;
      if (flag) {
        isSpatial = mergeResult.isSpatial && UNKNOWN === tmp2.ACTIVE;
        const mediaEngine = MediaEngineStore.getMediaEngine();
        mediaEngine.eachConnection((setSpatialAudioActive) => setSpatialAudioActive.setSpatialAudioActive(isSpatial), constants2.DEFAULT);
        const rTCConnection = RTCConnectionStore.getRTCConnection();
        flag = true;
        if (rTCConnection != null) {
          const result = rTCConnection.setSpatialAudioActive(isSpatial);
          flag = true;
        }
      }
      tmp = flag;
    }
    return tmp;
  },
  LOGOUT: function handleLogout() {
    let closure_13 = {};
    source = SpatialAudioOverrideSource.NONE;
    applyActiveOptions();
  }
};
const spatialAudioStore = new SpatialAudioStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/spatial_audio/SpatialAudioStore.tsx");

export default spatialAudioStore;
