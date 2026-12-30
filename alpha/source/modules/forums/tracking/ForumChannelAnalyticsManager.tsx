// Module ID: 8458
// Function ID: 8459
// Name: ForumChannelAnalyticsManager
// Dependencies: [5250, 8459, 2]

// Module 8458 (ForumChannelAnalyticsManager)
import getForumChannelLayoutDefault from "getForumChannelLayout" /* 8459 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import size from "module_2" /* 2 */;

let obj = Object.create((function ForumChannelAnalyticsManager() {
  const obj = Object.create(new.target.prototype);
  obj.layouts = new Map();
  obj.setFilterTagIds = function setFilterTagIds(filterTagIds) {
    obj.filterTagIds = filterTagIds;
  };
  obj.setSortOrder = function setSortOrder(sortOrder) {
    obj.sortOrder = sortOrder;
  };
  obj.setLayout = function setLayout(arg0, arg1) {
    const layouts = obj.layouts;
    const result = layouts.set(arg0, arg1);
  };
  obj.setTagSetting = function setTagSetting(tagSetting) {
    obj.tagSetting = tagSetting;
  };
  obj.getFilterTagIdsAnalytics = function getFilterTagIdsAnalytics() {
    let items;
    if (null != obj.filterTagIds) {
      const _Array = Array;
      items = Array.from(tmp.filterTagIds);
    } else {
      items = [];
    }
    return items;
  };
  obj.getSortOrderAnalytics = function getSortOrderAnalytics(id) {
    let sortOrder = obj.sortOrder;
    if (sortOrder == null) {
      const channel = ChannelStore.getChannel(id);
      let defaultSortOrder;
      if (channel != null) {
        defaultSortOrder = channel.getDefaultSortOrder();
      }
      sortOrder = defaultSortOrder;
    }
    return sortOrder;
  };
  obj.getLayoutAnalytics = function getLayoutAnalytics(id) {
    const channel = ChannelStore.getChannel(id);
    let tmp5Result;
    if (null != channel) {
      const layouts = obj.layouts;
      const tmp5 = getForumChannelLayoutDefault;
      tmp5Result = tmp5(channel, layouts.get(id));
    }
    return tmp5Result;
  };
  obj.getTagSettingAnalytics = function getTagSettingAnalytics(id) {
    let tagSetting = obj.tagSetting;
    if (tagSetting == null) {
      const channel = ChannelStore.getChannel(id);
      let defaultTagSetting;
      if (channel != null) {
        defaultTagSetting = channel.getDefaultTagSetting();
      }
      tagSetting = defaultTagSetting;
    }
    return tagSetting;
  };
  new Map();
  return obj;
}).prototype);
const map = new Map();
obj.layouts = map;
obj.setFilterTagIds = function setFilterTagIds(filterTagIds) {
  obj.filterTagIds = filterTagIds;
};
obj.setSortOrder = function setSortOrder(sortOrder) {
  obj.sortOrder = sortOrder;
};
obj.setLayout = function setLayout(arg0, arg1) {
  const layouts = obj.layouts;
  const result = layouts.set(arg0, arg1);
};
obj.setTagSetting = function setTagSetting(tagSetting) {
  obj.tagSetting = tagSetting;
};
obj.getFilterTagIdsAnalytics = function getFilterTagIdsAnalytics() {
  let items;
  if (null != obj.filterTagIds) {
    const _Array = Array;
    items = Array.from(tmp.filterTagIds);
  } else {
    items = [];
  }
  return items;
};
obj.getSortOrderAnalytics = function getSortOrderAnalytics(id) {
  let sortOrder = obj.sortOrder;
  if (sortOrder == null) {
    const channel = ChannelStore.getChannel(id);
    let defaultSortOrder;
    if (channel != null) {
      defaultSortOrder = channel.getDefaultSortOrder();
    }
    sortOrder = defaultSortOrder;
  }
  return sortOrder;
};
obj.getLayoutAnalytics = function getLayoutAnalytics(id) {
  const channel = ChannelStore.getChannel(id);
  let tmp5Result;
  if (null != channel) {
    const layouts = obj.layouts;
    const tmp5 = getForumChannelLayoutDefault;
    tmp5Result = tmp5(channel, layouts.get(id));
  }
  return tmp5Result;
};
obj.getTagSettingAnalytics = function getTagSettingAnalytics(id) {
  let tagSetting = obj.tagSetting;
  if (tagSetting == null) {
    const channel = ChannelStore.getChannel(id);
    let defaultTagSetting;
    if (channel != null) {
      defaultTagSetting = channel.getDefaultTagSetting();
    }
    tagSetting = defaultTagSetting;
  }
  return tagSetting;
};
let result = size.fileFinishedImporting("modules/forums/tracking/ForumChannelAnalyticsManager.tsx");

export default obj;
