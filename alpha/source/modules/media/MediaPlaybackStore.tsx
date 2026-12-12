// Module ID: 16525
// Function ID: 16526
// Name: MediaPlaybackStore
// Dependencies: [109, 1457, 504, 572, 2]
// Exports: getPlaybackCacheKey

// Module 16525 (MediaPlaybackStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import LRUCacheDefault from "LRUCache" /* 1457 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import size from "module_2" /* 2 */;

let closure_0 = ["positions"];
let MediaPlaybackType = { VOICE_MESSAGE: "voice_message" };
let obj2 = { rates: { [MediaPlaybackType.VOICE_MESSAGE]: 1 }, positions: new LRUCacheDefault({ max: 25 }) };
const obj3 = {};
new LRUCacheDefault({ max: 25 });
let merged = Object.assign(obj2);
MediaPlaybackType = obj3;
const DeviceSettingsStore = get_initializedDefault.DeviceSettingsStore;
class MediaPlaybackStore extends DeviceSettingsStore {
  initialize(arg0) {
    let obj = arg0;
    if (arg0 == null) {
      obj = {};
    }
    const positions = obj.positions;
    obj2 = {};
    const tmp = _objectWithoutProperties(obj, closure_0);
    const merged = Object.assign(obj2);
    const merged1 = Object.assign(tmp);
    obj = obj2;
    if (null != positions) {
      const positions2 = obj.positions;
      positions2.load(positions);
    }
  }
  getUserAgnosticState() {
    let obj;
    let positions;
    obj = { rates: obj.rates, positions: positions.dump() };
    positions = obj.positions;
    return obj;
  }
  getPlaybackRate(arg0) {
    let num = obj.rates[arg0];
    if (num == null) {
      num = 1;
    }
    return num;
  }
  getPlaybackPosition(arg0) {
    const positions = obj.positions;
    let num = positions.get(arg0);
    if (num == null) {
      num = 0;
    }
    return num;
  }
}
const prototype = MediaPlaybackStore.prototype;
MediaPlaybackStore.displayName = "MediaPlaybackStore";
MediaPlaybackStore.persistKey = "MediaPlaybackStore";
const obj4 = {
  MEDIA_PLAYBACK_RATE_UPDATE: function handlePlaybackRateUpdate(arg0) {
    let playbackType;
    let rate;
    const obj = { rates: obj2 };
    ({ rate, playbackType } = arg0);
    const merged = Object.assign(obj);
    obj2 = {};
    const merged1 = Object.assign(obj.rates);
    obj2[playbackType] = rate;
  },
  MEDIA_PLAYBACK_POSITION_UPDATE: function handlePlaybackPositionUpdate(arg0) {
    let cacheKey;
    let position;
    ({ cacheKey, position } = arg0);
    if (position > 0.5) {
      if (position < 0.95 * tmp) {
        const positions2 = obj.positions;
        const result = positions2.set(cacheKey, position);
      }
    }
    const positions = obj.positions;
    positions.del(cacheKey);
  }
};
const mediaPlaybackStore = new MediaPlaybackStore(DispatcherDefault, obj4);
let result = size.fileFinishedImporting("modules/media/MediaPlaybackStore.tsx");

export default mediaPlaybackStore;
export { MediaPlaybackType };
export function getPlaybackCacheKey(arg0, arg1) {
  return "" + arg0 + "-" + arg1;
}
