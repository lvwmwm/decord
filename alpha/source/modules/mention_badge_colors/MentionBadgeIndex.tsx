// Module ID: 15698
// Function ID: 15699
// Name: MentionBadgeIndex
// Dependencies: [15699, 2]

// Module 15698 (MentionBadgeIndex)
import MentionBadgeKind from "MentionBadgeKind" /* 15699 */;
import size_mod from "module_2" /* 2 */;

let size = size_mod;
let result = size.fileFinishedImporting("modules/mention_badge_colors/MentionBadgeIndex.tsx");
class MentionBadgeIndex {
  constructor() {
    const merged = Object.assign({ channels: null, guilds: null });
    merged[0] = new Map();
    new Map();
    merged[1] = new Map();
    new Map();
    return merged;
  }
  set(arg0, guildId) {
    const self = this;
    const channels = this.channels;
    const value = channels.get(arg0);
    guildId = undefined;
    if (value != null) {
      guildId = value.guildId;
    }
    if (guildId === guildId.guildId) {
      if (value.kind === guildId.kind) {
        return false;
      }
    }
    self.delete(arg0);
    const channels2 = self.channels;
    const result = channels2.set(arg0, guildId);
    if (null != guildId.guildId) {
      const guilds = self.guilds;
      let value2 = guilds.get(guildId.guildId);
      if (value2 == null) {
        const _Map = Map;
        const self2 = this;
        const self3 = this;
        value2 = new Map();
      }
      const result1 = value2.set(arg0, guildId.kind);
      const guilds2 = self.guilds;
      const result2 = guilds2.set(guildId.guildId, value2);
    }
    return true;
  }
  delete(arg0) {
    const self = this;
    const channels = this.channels;
    const value = channels.get(arg0);
    if (null == value) {
      return false;
    } else {
      const channels2 = self.channels;
      channels2.delete(arg0);
      if (null != value.guildId) {
        const guilds = self.guilds;
        const value2 = guilds.get(value.guildId);
        if (value2 != null) {
          value2.delete(arg0);
        }
        size = undefined;
        if (value2 != null) {
          size = value2.size;
        }
        if (0 === size) {
          const guilds2 = self.guilds;
          guilds2.delete(value.guildId);
        }
      }
      return true;
    }
  }
  clear() {
    const channels = this.channels;
    const tmp = this.channels.size > 0;
    channels.clear();
    const guilds = this.guilds;
    guilds.clear();
    return tmp;
  }
  keys() {
    const channels = this.channels;
    return channels.keys();
  }
  getChannel(arg0) {
    const channels = this.channels;
    const value = channels.get(arg0);
    let kind;
    if (value != null) {
      kind = value.kind;
    }
    if (kind == null) {
      kind = MentionBadgeKind.MentionBadgeKind.UNKNOWN;
    }
    return kind;
  }
  getGuilds(arr) {
    const self = this;
    const obj = MentionBadgeKind;
    return obj.combineMentionBadgeKinds(arr.flatMap((item) => {
      const guilds = self.guilds;
      const value = guilds.get(item);
      let items1;
      if (value != null) {
        items1 = value.values();
      }
      if (items1 == null) {
        items1 = [];
      }
      const items = [...items1];
      return items;
    }));
  }
}
const prototype = MentionBadgeIndex.prototype;

export { MentionBadgeIndex };
