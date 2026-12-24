// Module ID: 21470
// Function ID: 21471
// Name: CapGuildDescriptor
// Dependencies: [21471, 21472, 1071, 2]

// Module 21470 (CapGuildDescriptor)
import Constants from "Constants" /* 1071 */;
import CapGuildConstants from "CapGuildConstants" /* 21472 */;
import CapGuildViewStore from "CapGuildViewStore" /* 21471 */;
import size from "module_2" /* 2 */;

let items;
let items1;
let obj2;
let obj3;
const CAP_GUILD_ID = CapGuildConstants.CAP_GUILD_ID;
const SearchTypes = Constants.SearchTypes;
let obj = {
  identity: {
    id: CAP_GUILD_ID,
    aliases: [],
    getGuildRecord() {
      const model = CapGuildViewStore.getModel();
      let guildRecord;
      if (model != null) {
        guildRecord = model.getGuildRecord();
      }
      return guildRecord;
    },
    getDisplayName() {
      return "Cap";
    }
  },
  availability: obj2,
  navigation: {
    getEntryRoute() {
      const items = [undefined, null];
      return items;
    },
    remembersSelection: false,
    resolveRoute(channelId) {
      return CapGuildViewStore.resolveRoute(channelId.channelId);
    }
  },
  channels: obj3,
  subscriptions: {
    getExtraGuildIds() {
      const model = CapGuildViewStore.getModel();
      let subscriptionGuildIds;
      if (model != null) {
        subscriptionGuildIds = model.getSubscriptionGuildIds();
      }
      if (subscriptionGuildIds == null) {
        subscriptionGuildIds = [];
      }
      return subscriptionGuildIds;
    }
  }
};
obj2 = {
  isAvailable() {
    return CapGuildViewStore.canAccess();
  },
  stores: items
};
items = [CapGuildViewStore];
obj3 = {
  stores: items1,
  getChannelList() {
    return CapGuildViewStore.getChannelList();
  },
  containsChannel(arg0) {
    const model = CapGuildViewStore.getModel();
    let flag;
    if (model != null) {
      flag = model.containsChannel(arg0);
    }
    if (flag == null) {
      flag = false;
    }
    return flag;
  },
  getChannelRecords() {
    return [];
  },
  getCategoryRecords() {
    return [];
  },
  getChannelRouteGuildId(getGuildId) {
    return getGuildId.getGuildId();
  },
  getSearchContext(isThread) {
    let tmp = null;
    if (null != isThread) {
      tmp = null;
      if (isThread.isThread()) {
        tmp = null;
        if (null != isThread.guild_id) {
          const obj = { type: SearchTypes.GUILD_CHANNEL, guildId: null, channelId: null };
          ({ guild_id: obj.guildId, id: obj.channelId } = isThread);
          tmp = obj;
        }
      }
    }
    return tmp;
  }
};
items1 = [CapGuildViewStore];
const result = size.fileFinishedImporting("modules/cap/entrypoints/CapGuildDescriptor.tsx");

export const capDescriptor = obj;
