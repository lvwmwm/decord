// Module ID: 21457
// Function ID: 21458
// Name: CapGuildViewStore
// Dependencies: [21458, 5256, 504, 1392, 572, 2]

// Module 21457 (CapGuildViewStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import UserStore from "UserStore" /* 1392 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import CapGuildConstants from "CapGuildConstants" /* 21458 */;
import size from "module_2" /* 2 */;

const CAP_GUILD_ID = CapGuildConstants.CAP_GUILD_ID;
const isStaticChannelRoute = ChannelConstants.isStaticChannelRoute;
const Store = get_initializedDefault.Store;
class CapGuildViewStore extends Store {
  initialize() {
    const _default = UserStore.default;
    this.userStore = _default;
    this.waitFor(_default);
  }
  canAccess() {
    return false;
  }
  getModel() {
    return this.model;
  }
  setModel(model) {
    this.model = model;
  }
  resolveRoute(channelId) {
    let items;
    let route;
    if (null != channelId) {
      if (isStaticChannelRoute(channelId)) {
        const obj = { guildId: CAP_GUILD_ID, route: items };
        items = [undefined, null];
        route = obj;
      }
      return route;
    }
    const model = this.model;
    route = undefined;
    if (model != null) {
      route = model.resolveRoute(channelId);
    }
    if (route == null) {
      route = null;
    }
  }
  getChannelList() {
    const readList = this.readList;
    let list;
    if (readList != null) {
      list = readList();
    }
    return list;
  }
  setChannelList(readList) {
    this.readList = readList;
  }
}
const prototype = CapGuildViewStore.prototype;
CapGuildViewStore.displayName = "CapGuildViewStore";
const capGuildViewStore = new CapGuildViewStore(DispatcherDefault, {});
const result = size.fileFinishedImporting("modules/cap/entrypoints/CapGuildViewStore.tsx");

export default capGuildViewStore;
export { CapGuildViewStore };
