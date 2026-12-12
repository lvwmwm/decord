// Module ID: 15700
// Function ID: 15701
// Name: _slicedToArray
// Dependencies: [32, 2]

// Module 15700 (_slicedToArray)
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

let map, map1;

let result = size.fileFinishedImporting("modules/mention_badge_colors/MentionBadgeCache.tsx");
class MentionBadgeCache {
  constructor() {
    const merged = Object.assign({ channels: null, recentByChannel: null });
    merged[0] = new Map();
    new Map();
    merged[1] = new Map();
    new Map();
    return merged;
  }
  recentFor(arg0, mentions) {
    let closure_129_2;
    let closure_129_3;
    const self = this;
    if (mentions !== this.recent) {
      const _Map2 = Map;
      const self4 = this;
      const self5 = this;
      map = new Map();
      let items = mentions;
      if (mentions == null) {
        items = [];
      }
      let tmp = items;
      for (const item10009 of items) {
        let tmp3 = item10009;
        let items1 = map.get(item10009.channel_id) ?? [];
        let arr = items1.push(tmp3);
        let result = map.set(tmp3.channel_id, items1);
        continue;
      }
      const _Map = Map;
      const self2 = this;
      const self3 = this;
      map1 = new Map(tmp19);
      function _loop() {
        const recentByChannel = self.recentByChannel;
        const value = recentByChannel.get(closure_1_2);
        length = undefined;
        const tmp = closure_1_2;
        if (value != null) {
          length = value.length;
        }
        const tmp3 = length === length.length && length.every((item, index) => item === value[index]);
        if (tmp3) {
          const result = map1.set(tmp, value);
        }
      }
      const tmp11 = map[Symbol.iterator]();
      while (tmp11 !== undefined) {
        let tmp16 = _slicedToArray(tmp13, 2);
        [closure_129_2, closure_129_3] = tmp16;
        let _loopResult = _loop();
        continue;
      }
      self.recent = mentions;
      self.recentByChannel = map1;
    }
    let recentByChannel = self.recentByChannel;
    return recentByChannel.get(arg0);
  }
  get(arg0, inputs, fn) {
    const channels = this.channels;
    const iter = channels.get(arg0);
    let length;
    if (iter != null) {
      length = iter.inputs.length;
    }
    if (length === inputs.length) {
      if (inputs.every((item, index) => Object.is(item, iter.inputs[index]))) {
        return iter.value;
      }
    }
    const tmp2 = fn();
    const channels2 = this.channels;
    const obj = { inputs, value: tmp2 };
    const result = channels2.set(arg0, obj);
    return tmp2;
  }
  delete(arg0) {
    const channels = this.channels;
    channels.delete(arg0);
  }
  clear() {
    const channels = this.channels;
    channels.clear();
    this.recent = undefined;
    const recentByChannel = this.recentByChannel;
    recentByChannel.clear();
  }
}
const prototype = MentionBadgeCache.prototype;

export { MentionBadgeCache };
