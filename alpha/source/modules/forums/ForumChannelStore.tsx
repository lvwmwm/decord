// Module ID: 12814
// Function ID: 12815
// Name: ForumChannelStore
// Dependencies: [5151, 5160, 5159, 5161, 8358, 1266, 38, 8359, 560, 8360, 504, 2]
// Exports: useForumChannelStore, useForumChannelStoreApi

// Module 12814 (ForumChannelStore)
import _modDef38 from "module_38" /* 38 */;
import ThreadSortOrder from "ThreadSortOrder" /* 5159 */;
import ForumLayout from "ForumLayout" /* 5160 */;
import ThreadSearchTagSetting from "ThreadSearchTagSetting" /* 5161 */;
import ForumChannelAnalyticsManagerDefault from "ForumChannelAnalyticsManager" /* 8358 */;
import getForumChannelLayoutDefault from "getForumChannelLayout" /* 8359 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import module_560 from "module_560" /* 560 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

function setChannelState(channelId, arg1) {
  let channelStates;
  const value = channelStates.get();
  const channelState = channelStates.getChannelState(channelId);
  channelStates = {};
  const merged = Object.assign(value.channelStates);
  const obj2 = {};
  const merged1 = Object.assign(channelState);
  const merged2 = Object.assign(arg1);
  channelStates[channelId] = obj2;
  const obj3 = ForumChannelAnalyticsManagerDefault;
  obj3.setLayout(channelId, channelStates[channelId].layoutType);
  const obj4 = channelStates(dependencyMap[5]);
  obj4.batchUpdates(() => {
    channelStates = { channelStates };
    return channelStates.set(channelStates);
  });
}
function getChannelState(channelId) {
  if (null == channelId) {
    return obj;
  } else {
    let tmp6 = obj.get().channelStates[channelId];
    if (null == tmp6) {
      const channel = ChannelStore.getChannel(channelId);
      _modDef38(null != channel, "[Forum Channel Store] The channel should not be missing.");
      obj = { layoutType: getForumChannelLayoutDefault(channel), sortOrder: channel.getDefaultSortOrder(), tagFilter: set, tagSetting: channel.getDefaultTagSetting() };
      tmp6 = obj;
    }
    return tmp6;
  }
}
function setTagFilter(id, set) {
  obj = { tagFilter: set };
  obj.setChannelState(id, obj);
  const obj2 = ForumChannelAnalyticsManagerDefault;
  obj2.setFilterTagIds(set);
}
function setSortOrder(channelId, sortOrder) {
  obj = { sortOrder };
  obj.setChannelState(channelId, obj);
  const obj2 = ForumChannelAnalyticsManagerDefault;
  obj2.setSortOrder(sortOrder);
}
function setLayoutType(channelId, c8) {
  obj = { layoutType: c8 };
  obj.setChannelState(channelId, obj);
}
function setTagSetting(channelId, tagSetting) {
  obj = { tagSetting };
  obj.setChannelState(channelId, obj);
  const obj2 = ForumChannelAnalyticsManagerDefault;
  obj2.setTagSetting(tagSetting);
}
let set = new Set();
let obj = { layoutType: ForumLayout.ForumLayout.LIST, sortOrder: ThreadSortOrder.ThreadSortOrder.CREATION_DATE, tagFilter: set, tagSetting: ThreadSearchTagSetting.ThreadSearchTagSetting.MATCH_SOME };
function ForumChannelStoreState(set, get) {
  obj = Object.create(new.target.prototype);
  obj.channelStates = {};
  obj.setChannelState = setChannelState;
  obj.getChannelState = getChannelState;
  obj.toggleTagFilter = function toggleTagFilter(channelId, arg1) {
    set = new Set(obj.getChannelState(channelId).tagFilter);
    if (set.has(arg1)) {
      set.delete(arg1);
    } else {
      set.add(arg1);
    }
    obj.setTagFilter(channelId, set);
  };
  obj.setTagFilter = setTagFilter;
  obj.setSortOrder = setSortOrder;
  obj.setLayoutType = setLayoutType;
  obj.setTagSetting = setTagSetting;
  obj.set = set;
  obj.get = get;
  return obj;
}
let closure_7 = module_560.create((set, get) => {
  if (typeof ForumChannelStoreState === "function") {
    obj = Object.create(tmp.prototype);
    obj.channelStates = {};
    obj.setChannelState = setChannelState;
    obj.getChannelState = getChannelState;
    obj.toggleTagFilter = function toggleTagFilter(channelId, arg1) {
      set = new Set(obj.getChannelState(channelId).tagFilter);
      if (set.has(arg1)) {
        set.delete(arg1);
      } else {
        set.add(arg1);
      }
      obj.setTagFilter(channelId, set);
    };
    obj.setTagFilter = setTagFilter;
    obj.setSortOrder = setSortOrder;
    obj.setLayoutType = setLayoutType;
    obj.setTagSetting = setTagSetting;
    obj.set = set;
    obj.get = get;
    return obj;
  } else {
    throw new TypeError("Trying to call a non-function");
  }
});
const result = size.fileFinishedImporting("modules/forums/ForumChannelStore.tsx");

export function useForumChannelStore(parent_id) {
  _require = parent_id;
  obj = closure_7();
  const obj2 = require("GameInvitesListViewExperiment");
  const gameInvitesListViewEnabled = obj2.useGameInvitesListViewEnabled();
  const items = [ChannelStore];
  const obj3 = require("get initialized");
  const stateFromStores = obj3.useStateFromStores(items, () => ChannelStore.getChannel(parent_id));
  const tmp = _require;
  if (null == stateFromStores) {
    return obj;
  } else {
    const channelState = obj.getChannelState(parent_id);
    let tmp5 = channelState;
    if (stateFromStores.isGameInvitesChannel()) {
      tmp5 = channelState;
      if (!gameInvitesListViewEnabled) {
        const obj4 = { layoutType: tmp(5160).ForumLayout.GRID };
        const merged = Object.assign(channelState);
        tmp5 = obj4;
      }
    }
    return tmp5;
  }
}
export function useForumChannelStoreApi() {
  return closure_7;
}
