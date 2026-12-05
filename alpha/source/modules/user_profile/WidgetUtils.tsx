// Module ID: 14837
// Function ID: 14838
// Name: WidgetUtils
// Dependencies: [32, 1389, 7786, 14832, 7789, 14838, 6777, 1113, 12, 7788, 14839, 14840, 7791, 14827, 9302, 6779, 2]
// Exports: addPendingGameToWidget, addUploadingClipToClipsGalleryWidget, addWidgetToPending, commitUploadedClipInClipsGalleryWidget, getGameWidgetSubtitle, getRandomElement, getRandomElements, getSavedWidgets, getUniqueWidgetGames, getWidgetTitle, hasUploadingClipInClipsGalleryWidget, isGameAllowedInGameWidgets, isGameLimitReached, isNewGameWidgetBlockedByLimit, removeClipFromClipsGalleryWidget, removePendingGameFromWidget, removeTagFromClip, removeTagFromGame, removeWidgetFromPending, reorderClipsInClipsGalleryWidget, reorderGamesInWidget, reorderWidgets, setGameOrderInWidget, updateClipTagsInClipsGalleryWidget, updateClipTitleInClipsGalleryWidget, updatePendingGameComment, updatePendingGameTags, updateUnsavedClipThumbnailInClipsGalleryWidget, widgetMaxGames

// Module 14837 (WidgetUtils)
import _modDef12 from "module_12" /* 12 */;
import GameWidgetLimits from "GameWidgetLimits" /* 6777 */;
import utils from "utils" /* 6779 */;
import UserProfileGameWidgetTypes from "UserProfileGameWidgetTypes" /* 7788 */;
import UserProfileWidgetConstants from "UserProfileWidgetConstants" /* 7789 */;
import WidgetGameTag from "WidgetGameTag" /* 14827 */;
import shared_ClipsConstants from "shared/ClipsConstants" /* 14838 */;
import UserWidgetLimits from "UserWidgetLimits" /* 14839 */;
import WidgetActionCreatorsDefault from "WidgetActionCreators" /* 14840 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import UserStore from "UserStore" /* 1389 */;
import UserProfileStore from "UserProfileStore" /* 7786 */;
import WidgetStore from "WidgetStore" /* 14832 */;
import size from "module_2" /* 2 */;

let map, set, uniqueKey;

let tmp;
const UserProfileClipsGalleryWidgetTypes = tmp(7791);
const f107974 = (item) => item instanceof UserProfileClipsGalleryWidgetTypes.ClipsGalleryWidget;
function getCurrentWidgets() {
  let widgets;
  const obj = WidgetStore;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = obj.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  return widgets;
}
function findGameWidget(widgetType) {
  let widgets;
  let closure_0 = widgetType;
  const obj = WidgetStore;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = obj.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  const found = widgets.filter(UserProfileGameWidgetTypes.isGameWidget);
  let found1 = found.find((type) => type.type === closure_0);
  if (found1 == null) {
    found1 = null;
  }
  return found1;
}
function replaceWidgetInList(clipsGalleryWidget) {
  let widgets;
  let closure_0 = clipsGalleryWidget;
  const obj = WidgetStore;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = obj.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  const findIndexResult = widgets.findIndex((getUniqueKey) => {
    uniqueKey = getUniqueKey.getUniqueKey();
    return uniqueKey === uniqueKey.getUniqueKey();
  });
  if (-1 === findIndexResult) {
    const items = [clipsGalleryWidget];
    HermesBuiltin.arraySpread(items, widgets, 1);
    return items;
  } else {
    const items1 = [];
    HermesBuiltin.arraySpread(items1, widgets, 0);
    items1[findIndexResult] = clipsGalleryWidget;
    return items1;
  }
}
function isWidgetLimitReached(found) {
  let arr = found;
  if (found === undefined) {
    let widgets;
    const obj = WidgetStore;
    if (WidgetStore.hasPendingChanges()) {
      let pendingWidgets = obj.getPendingWidgets();
      if (pendingWidgets == null) {
        pendingWidgets = [];
      }
      widgets = pendingWidgets;
    } else {
      const currentUser = UserStore.getCurrentUser();
      let userProfile = null;
      if (null != currentUser) {
        userProfile = UserProfileStore.getUserProfile(currentUser.id);
      }
      widgets = undefined;
      if (userProfile != null) {
        widgets = userProfile.widgets;
      }
      if (widgets == null) {
        widgets = [];
      }
    }
    arr = widgets;
  }
  return arr.length >= UserWidgetLimits.USER_WIDGETS_MAX_LENGTH;
}
function reorderMovableWidgets(isBoardWidget, dragIndex, dropIndex) {
  let closure_0 = isBoardWidget;
  const obj = getCurrentWidgets();
  const flatMapResult = obj.flatMap((item, index) => {
    let items1;
    if (closure_0(item)) {
      const items = [index];
      items1 = items;
    } else {
      items1 = [];
    }
    return items1;
  });
  if (dragIndex !== dropIndex) {
    if (dragIndex >= 0) {
      if (dragIndex < flatMapResult.length) {
        if (dropIndex >= 0) {
          if (dropIndex < flatMapResult.length) {
            const mapped = flatMapResult.map((item) => obj[item]);
            mapped.splice(dropIndex, 0, _slicedToArray(mapped.splice(dragIndex, 1), 1)[0]);
            let items = [];
            HermesBuiltin.arraySpread(items, obj, 0);
            const entries = flatMapResult.entries();
            const tmp17 = entries[Symbol.iterator]();
            while (tmp17 !== undefined) {
              let tmp6 = _slicedToArray(tmp3, 2);
              items[tmp6[1]] = mapped[tmp6[0]];
              continue;
            }
            const obj2 = WidgetActionCreatorsDefault;
            obj2.setPendingWidgets(items);
          }
        }
      }
    }
  }
}
const WIDGET_TITLES_BY_TYPE = UserProfileWidgetConstants.WIDGET_TITLES_BY_TYPE;
let closure_8 = shared_ClipsConstants.USER_WIDGET_CLIPS_GALLERY_MAX_LENGTH;
let result = size.fileFinishedImporting("modules/user_profile/WidgetUtils.tsx");

export function getWidgetTitle(widget) {
  return WIDGET_TITLES_BY_TYPE[widget.type](widget);
}
export function getGameWidgetSubtitle(games, showEditingControls) {
  if (showEditingControls.showEditingControls) {
    if (games.games.length > 0) {
      let stringResult;
      if (1 === GameWidgetLimits.GAME_WIDGET_LIMITS_BY_TYPE[games.type]) {
        const intl2 = tmp(1113).intl;
        stringResult = intl2.string(tmp(1113).t.wiXdEa);
      } else {
        const intl = tmp(1113).intl;
        const format = intl.format;
        const obj = { numGames: GameWidgetLimits.GAME_WIDGET_LIMITS_BY_TYPE[games.type] };
        const prop = tmp(1113).t["zR1+0/"];
        stringResult = format(prop, obj);
      }
      return stringResult;
    }
  }
}
export function getUniqueWidgetGames(widget) {
  const obj = _modDef12;
  return obj.uniqBy(widget.games, "gameId");
}
export function widgetMaxGames(type) {
  let num = 0;
  if (type in GameWidgetLimits.GAME_WIDGET_LIMITS_BY_TYPE) {
    num = GameWidgetLimits.GAME_WIDGET_LIMITS_BY_TYPE[type];
  }
  return num;
}
export function getRandomElement(arg0) {
  return arg0[Math.floor(Math, Math.random(Math) * arg0.length)];
}
export function getRandomElements(arg0, arg1) {
  const items = [...arg0];
  const sorted = items.sort(() => 0.5 - Math.random());
  return sorted.slice(0, arg1);
}
export function getSavedWidgets() {
  const currentUser = UserStore.getCurrentUser();
  let userProfile = null;
  if (null != currentUser) {
    userProfile = UserProfileStore.getUserProfile(currentUser.id);
  }
  let widgets;
  if (userProfile != null) {
    widgets = userProfile.widgets;
  }
  if (widgets == null) {
    widgets = [];
  }
  return widgets;
}
export { replaceWidgetInList };
export { isWidgetLimitReached };
export function isNewGameWidgetBlockedByLimit(widgetType) {
  const tmp = null == findGameWidget(widgetType) && isWidgetLimitReached();
  return tmp;
}
export function addWidgetToPending(applicationWidget) {
  let widgets;
  let closure_0 = applicationWidget;
  const obj = WidgetStore;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = obj.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  let flag = null == widgets.find((getUniqueKey) => {
    uniqueKey = getUniqueKey.getUniqueKey();
    return uniqueKey === uniqueKey.getUniqueKey();
  });
  const tmp8 = widgets;
  if (flag) {
    flag = !isWidgetLimitReached(widgets);
  }
  if (flag) {
    const items = [applicationWidget];
    const setPendingWidgets = WidgetActionCreatorsDefault.setPendingWidgets;
    WidgetActionCreatorsDefault;
    HermesBuiltin.arraySpread(items, tmp8, 1);
    setPendingWidgets(items);
    flag = true;
  }
  return flag;
}
export function removeWidgetFromPending(arg0) {
  let widgets;
  let closure_0 = arg0;
  const obj = WidgetStore;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = obj.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  const found = widgets.filter((getUniqueKey) => {
    uniqueKey = getUniqueKey.getUniqueKey();
    return uniqueKey !== uniqueKey.getUniqueKey();
  });
  const obj2 = WidgetActionCreatorsDefault;
  obj2.setPendingWidgets(found);
}
export function addUploadingClipToClipsGalleryWidget(arg0) {
  let items;
  let widgets;
  let closure_0 = arg0;
  const obj = WidgetStore;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = obj.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  let found = widgets.find(f107974);
  if (found == null) {
    found = null;
  }
  let clips;
  if (found != null) {
    clips = found.clips;
  }
  if (clips == null) {
    clips = [];
  }
  if (clips.length >= closure_8) {
    return false;
  } else if (clips.some((status) => "uploading" === status.status && status.localClipId === localClipId.localClipId)) {
    return false;
  } else {
    let id;
    const ClipsGalleryWidget = UserProfileClipsGalleryWidgetTypes.ClipsGalleryWidget;
    if (found != null) {
      id = found.id;
    }
    const obj2 = { id, clips: items };
    items = [];
    items[HermesBuiltin.arraySpread(items, clips, 0)] = arg0;
    const self = this;
    const self2 = this;
    const clipsGalleryWidget = new ClipsGalleryWidget(obj2);
    const obj3 = WidgetActionCreatorsDefault;
    obj3.setPendingWidgets(replaceWidgetInList(clipsGalleryWidget));
    return true;
  }
}
export function hasUploadingClipInClipsGalleryWidget(arg0) {
  let widgets;
  let closure_0 = arg0;
  const obj = WidgetStore;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = obj.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  let found = widgets.find(f107974);
  if (found == null) {
    found = null;
  }
  let flag;
  if (found != null) {
    const clips = found.clips;
    flag = clips.some((id) => id.id === closure_0 && "uploading" === id.status);
  }
  if (flag == null) {
    flag = false;
  }
  return flag;
}
export function updateUnsavedClipThumbnailInClipsGalleryWidget(arg0, arg1) {
  let clips;
  let widgets;
  let closure_0 = arg0;
  let closure_1 = arg1;
  let obj = WidgetStore;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = obj.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    widgets = pendingWidgets;
  } else {
    let tmp = UserStore;
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  let found = widgets.find(f107974);
  if (found == null) {
    found = null;
  }
  let found1;
  if (found != null) {
    const clips1 = found.clips;
    found1 = clips1.find((id) => id.id === closure_0);
  }
  if (null != found) {
    if (null != found1) {
      if ("saved" !== found1.status) {
        const obj4 = {
          id: null,
          clips: clips.map((item) => {
                  let tmp = item;
                  if (item === found1) {
                    const obj = { thumbnail };
                    const merged = Object.assign(tmp2);
                    tmp = obj;
                  }
                  return tmp;
                })
        };
        ({ id: obj2.id, clips } = found);
        const ClipsGalleryWidget = UserProfileClipsGalleryWidgetTypes.ClipsGalleryWidget;
        const self = this;
        const self2 = this;
        const clipsGalleryWidget = new ClipsGalleryWidget(obj4);
        const obj3 = WidgetActionCreatorsDefault;
        obj3.setPendingWidgets(replaceWidgetInList(clipsGalleryWidget));
      }
    }
  }
}
export function commitUploadedClipInClipsGalleryWidget(arg0, arg1) {
  let clips;
  let widgets;
  let closure_0 = arg0;
  let closure_1 = arg1;
  let obj = WidgetStore;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = obj.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    widgets = pendingWidgets;
  } else {
    let tmp = UserStore;
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  let found = widgets.find(f107974);
  if (found == null) {
    found = null;
  }
  let found1;
  if (found != null) {
    const clips1 = found.clips;
    found1 = clips1.find((id) => id.id === closure_0);
  }
  if (null != found) {
    let status;
    if (found1 != null) {
      status = found1.status;
    }
    if ("uploading" === status) {
      const obj4 = {
        id: null,
        clips: clips.map((item) => {
              let tmp = item;
              if (item === found1) {
                const obj = { status: "pending", uploadFilename };
                const merged = Object.assign(tmp2);
                tmp = obj;
              }
              return tmp;
            })
      };
      ({ id: obj2.id, clips } = found);
      const ClipsGalleryWidget = UserProfileClipsGalleryWidgetTypes.ClipsGalleryWidget;
      const self = this;
      const self2 = this;
      const clipsGalleryWidget = new ClipsGalleryWidget(obj4);
      const obj3 = WidgetActionCreatorsDefault;
      obj3.setPendingWidgets(replaceWidgetInList(clipsGalleryWidget));
      return true;
    }
  }
  return false;
}
export function updateClipTitleInClipsGalleryWidget(arg0, str) {
  let clips;
  let widgets;
  let closure_0 = arg0;
  let obj = WidgetStore;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = obj.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    widgets = pendingWidgets;
  } else {
    let tmp = UserStore;
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      let tmp5 = UserProfileStore;
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  let found = widgets.find(f107974);
  if (found == null) {
    found = null;
  }
  if (null != found) {
    let closure_1 = str.trim();
    const obj4 = {
      id: null,
      clips: clips.map((id) => {
          let tmp5;
          let tmp = id;
          if (id.id === closure_0) {
            const obj = { title: tmp5 };
            const merged = Object.assign(id);
            tmp5 = undefined;
            if ("" !== closure_1) {
              tmp5 = closure_1;
            }
            tmp = obj;
          }
          return tmp;
        })
    };
    ({ id: obj2.id, clips } = found);
    const ClipsGalleryWidget = UserProfileClipsGalleryWidgetTypes.ClipsGalleryWidget;
    const self = this;
    const self2 = this;
    const clipsGalleryWidget = new ClipsGalleryWidget(obj4);
    const obj3 = WidgetActionCreatorsDefault;
    obj3.setPendingWidgets(replaceWidgetInList(clipsGalleryWidget));
  }
}
export function reorderClipsInClipsGalleryWidget(arg0, arg1) {
  let widgets;
  const obj = WidgetStore;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = obj.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  let found = widgets.find(f107974);
  if (found == null) {
    found = null;
  }
  if (null != found) {
    if (arg0 !== arg1) {
      const items = [];
      HermesBuiltin.arraySpread(items, found.clips, 0);
      if (arg0 >= 0) {
        if (arg0 < items.length) {
          if (arg1 >= 0) {
            if (arg1 < items.length) {
              items.splice(arg1, 0, _slicedToArray(items.splice(arg0, 1), 1)[0]);
              const self = this;
              const self2 = this;
              const obj2 = { id: found.id, clips: items };
              const clipsGalleryWidget = new UserProfileClipsGalleryWidgetTypes.ClipsGalleryWidget(obj2);
              const obj3 = WidgetActionCreatorsDefault;
              obj3.setPendingWidgets(replaceWidgetInList(clipsGalleryWidget));
            }
          }
        }
      }
    }
  }
}
export function updateClipTagsInClipsGalleryWidget(arg0, arg1) {
  let clips;
  let closure_0 = arg0;
  let closure_1 = arg1;
  if (arg1.length <= GameWidgetLimits.USER_WIDGET_GAME_TAGS_MAX_LENGTH) {
    let widgets;
    const obj3 = WidgetStore;
    if (WidgetStore.hasPendingChanges()) {
      let pendingWidgets = obj3.getPendingWidgets();
      if (pendingWidgets == null) {
        pendingWidgets = [];
      }
      widgets = pendingWidgets;
    } else {
      const currentUser = UserStore.getCurrentUser();
      let userProfile = null;
      if (null != currentUser) {
        userProfile = UserProfileStore.getUserProfile(currentUser.id);
      }
      widgets = undefined;
      if (userProfile != null) {
        widgets = userProfile.widgets;
      }
      if (widgets == null) {
        widgets = [];
      }
    }
    let found = widgets.find(f107974);
    if (found == null) {
      found = null;
    }
    if (null != found) {
      const obj = {
        id: null,
        clips: clips.map((id) => {
              let tmp5;
              let tmp = id;
              if (id.id === closure_0) {
                const obj = { tags: tmp5 };
                const merged = Object.assign(id);
                tmp5 = undefined;
                if (found2.length > 0) {
                  tmp5 = found2;
                }
                tmp = obj;
              }
              return tmp;
            })
      };
      ({ id: obj.id, clips } = found);
      const ClipsGalleryWidget = UserProfileClipsGalleryWidgetTypes.ClipsGalleryWidget;
      const self = this;
      const self2 = this;
      const clipsGalleryWidget = new ClipsGalleryWidget(obj);
      const obj2 = WidgetActionCreatorsDefault;
      obj2.setPendingWidgets(replaceWidgetInList(clipsGalleryWidget));
    }
  }
}
export function removeTagFromClip(arg0, arg1) {
  let clips;
  let widgets;
  let closure_0 = arg0;
  let closure_1 = arg1;
  let obj = WidgetStore;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = obj.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    widgets = pendingWidgets;
  } else {
    let tmp = UserStore;
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      let tmp5 = UserProfileStore;
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  let found = widgets.find(f107974);
  if (found == null) {
    found = null;
  }
  if (null != found) {
    const clips1 = found.clips;
    const found1 = clips1.find((id) => id.id === closure_0);
    let tags;
    if (found1 != null) {
      tags = found1.tags;
    }
    let tmp9 = null != tags;
    if (tmp9) {
      tmp9 = 0 !== found1.tags.length;
    }
    if (tmp9) {
      const tags1 = found1.tags;
      const found2 = tags1.filter((item) => item !== closure_1);
      closure_0 = arg0;
      const tmp10 = require;
      if (found2.length <= GameWidgetLimits.USER_WIDGET_GAME_TAGS_MAX_LENGTH) {
        let widgets1;
        if (obj.hasPendingChanges()) {
          let pendingWidgets1 = obj.getPendingWidgets();
          if (pendingWidgets1 == null) {
            pendingWidgets1 = [];
          }
          widgets1 = pendingWidgets1;
        } else {
          const currentUser1 = UserStore.getCurrentUser();
          let userProfile1 = null;
          if (null != currentUser1) {
            userProfile1 = UserProfileStore.getUserProfile(currentUser1.id);
          }
          widgets1 = undefined;
          if (userProfile1 != null) {
            widgets1 = userProfile1.widgets;
          }
          if (widgets1 == null) {
            widgets1 = [];
          }
        }
        let found3 = widgets1.find(f107974);
        if (found3 == null) {
          found3 = null;
        }
        if (null != found3) {
          const obj4 = {
            id: null,
            clips: clips.map((id) => {
                      let tmp5;
                      let tmp = id;
                      if (id.id === closure_0) {
                        const obj = { tags: tmp5 };
                        const merged = Object.assign(id);
                        tmp5 = undefined;
                        if (found2.length > 0) {
                          tmp5 = found2;
                        }
                        tmp = obj;
                      }
                      return tmp;
                    })
          };
          ({ id: obj2.id, clips } = found3);
          const ClipsGalleryWidget = tmp10(7791).ClipsGalleryWidget;
          const self = this;
          const self2 = this;
          const clipsGalleryWidget = new ClipsGalleryWidget(obj4);
          const obj3 = WidgetActionCreatorsDefault;
          obj3.setPendingWidgets(replaceWidgetInList(clipsGalleryWidget));
        }
      }
    }
  }
}
export function removeClipFromClipsGalleryWidget(arg0) {
  let clips;
  let widgets;
  let closure_0 = arg0;
  const obj = WidgetStore;
  if (WidgetStore.hasPendingChanges()) {
    let pendingWidgets = obj.getPendingWidgets();
    if (pendingWidgets == null) {
      pendingWidgets = [];
    }
    widgets = pendingWidgets;
  } else {
    const currentUser = UserStore.getCurrentUser();
    let userProfile = null;
    if (null != currentUser) {
      userProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    widgets = undefined;
    if (userProfile != null) {
      widgets = userProfile.widgets;
    }
    if (widgets == null) {
      widgets = [];
    }
  }
  let found = widgets.find(f107974);
  if (found == null) {
    found = null;
  }
  if (null != found) {
    const clips2 = found.clips;
    if (clips2.some((id) => id.id === closure_0)) {
      const obj4 = { id: null, clips: clips.filter((id) => id.id !== closure_0) };
      ({ id: obj2.id, clips } = found);
      const ClipsGalleryWidget = UserProfileClipsGalleryWidgetTypes.ClipsGalleryWidget;
      const self = this;
      const self2 = this;
      const clipsGalleryWidget = new ClipsGalleryWidget(obj4);
      const obj3 = WidgetActionCreatorsDefault;
      obj3.setPendingWidgets(replaceWidgetInList(clipsGalleryWidget));
    }
  }
}
export function updatePendingGameTags(arr, gameId, tags) {
  let closure_0 = gameId;
  if (tags.length <= Object.values(WidgetGameTag.WidgetGameTag).length) {
    const tmp5 = findGameWidget(arr);
    if (null != tmp5) {
      const games = tmp5.games;
      const found = games.find((gameId) => gameId.gameId === closure_0);
      if (null != found) {
        const obj = { tags };
        const merged = Object.assign(found);
        const games1 = tmp5.games;
        const mapped = games1.map((gameId) => {
          let tmp = gameId;
          if (gameId.gameId === closure_0) {
            tmp = obj;
          }
          return tmp;
        });
        const obj2 = { games: mapped };
        const BaseGameWidget = UserProfileGameWidgetTypes.BaseGameWidget;
        const merged1 = Object.assign(tmp5);
        const self = this;
        const self2 = this;
        const baseGameWidget = new BaseGameWidget(obj2);
        const tmp19 = replaceWidgetInList(baseGameWidget);
        const obj3 = WidgetActionCreatorsDefault;
        obj3.setPendingWidgets(tmp19);
      }
    }
  }
}
export function removeTagFromGame(editableTagsWidgetType, arg1, tag) {
  let closure_0 = arg1;
  let closure_1 = tag;
  let tmp = findGameWidget;
  const tmp2 = findGameWidget(editableTagsWidgetType);
  if (null != tmp2) {
    const games = tmp2.games;
    const found = games.find((gameId) => gameId.gameId === closure_0);
    if (null != found) {
      if (null != found.tags) {
        if (0 !== found.tags.length) {
          const tags = found.tags;
          let found1 = tags.filter((item) => item !== closure_1);
          const type = tmp2.type;
          if (found1.length <= 0) {
            found1 = [];
          }
          closure_0 = arg1;
          const _Object = Object;
          const tmp4 = require;
          if (found1.length <= Object.values(WidgetGameTag.WidgetGameTag).length) {
            const tmpResult = tmp(type);
            if (null != tmpResult) {
              const games1 = tmpResult.games;
              const found2 = games1.find((gameId) => gameId.gameId === closure_0);
              if (null != found2) {
                const obj = { tags: found1 };
                const merged = Object.assign(found2);
                const games2 = tmpResult.games;
                const mapped = games2.map((gameId) => {
                  let tmp = gameId;
                  if (gameId.gameId === closure_0) {
                    tmp = obj;
                  }
                  return tmp;
                });
                const obj2 = { games: mapped };
                const BaseGameWidget = tmp4(7788).BaseGameWidget;
                const merged1 = Object.assign(tmpResult);
                const self = this;
                const self2 = this;
                const baseGameWidget = new BaseGameWidget(obj2);
                const tmp20 = replaceWidgetInList(baseGameWidget);
                const obj3 = WidgetActionCreatorsDefault;
                obj3.setPendingWidgets(tmp20);
              }
            }
          }
        }
      }
    }
  }
}
export function updatePendingGameComment(widgetType, arg1, trimmed) {
  let closure_0 = arg1;
  let tmp = findGameWidget(widgetType);
  if (null != tmp) {
    const games = tmp.games;
    const found = games.find((gameId) => gameId.gameId === closure_0);
    if (null != found) {
      if (trimmed !== found.comment) {
        const obj = { comment: trimmed };
        const merged = Object.assign(found);
        const games1 = tmp.games;
        const mapped = games1.map((gameId) => {
          let tmp = gameId;
          if (gameId.gameId === closure_0) {
            tmp = obj;
          }
          return tmp;
        });
        const obj2 = { games: mapped };
        const BaseGameWidget = UserProfileGameWidgetTypes.BaseGameWidget;
        const merged1 = Object.assign(tmp);
        const self = this;
        const self2 = this;
        const baseGameWidget = new BaseGameWidget(obj2);
        const tmp17 = replaceWidgetInList(baseGameWidget);
        const obj3 = WidgetActionCreatorsDefault;
        obj3.setPendingWidgets(tmp17);
      }
    }
  }
}
export function addPendingGameToWidget(ignoreMaxGames) {
  let game;
  let items1;
  let widgetType;
  ({ widgetType, game } = ignoreMaxGames);
  let flag = ignoreMaxGames.ignoreMaxGames;
  if (flag === undefined) {
    flag = false;
  }
  const tmp3 = findGameWidget(widgetType);
  let num = 0;
  const tmp2 = findGameWidget;
  if (widgetType in GameWidgetLimits.GAME_WIDGET_LIMITS_BY_TYPE) {
    num = tmp4(6777).GAME_WIDGET_LIMITS_BY_TYPE[widgetType];
  }
  if (null != tmp3) {
    const games = tmp3.games;
    let num2;
    if (games != null) {
      num2 = games.length;
    }
    if (num2 == null) {
      num2 = 0;
    }
    if (!flag) {
      if (num2 >= num) {
        return false;
      }
    }
    let games1 = tmp3.games;
    if (games1 == null) {
      games1 = [];
    }
    if (games1.some((gameId) => gameId.gameId === game.gameId)) {
      return false;
    }
  } else {
    const tmp6 = null == tmp2(widgetType) && isWidgetLimitReached();
    if (tmp6) {
      return false;
    }
  }
  const obj = { gameId: game.gameId, comment: game.comment, tags: game.tags };
  if (null != tmp3) {
    const items = [obj];
    let games2 = tmp3.games;
    if (games2 == null) {
      games2 = [];
    }
    HermesBuiltin.arraySpread(items, games2, 1);
    items1 = items;
  } else {
    items1 = [obj];
  }
  let tmp12 = tmp3;
  const BaseGameWidget = tmp4(7788).BaseGameWidget;
  const tmp11 = replaceWidgetInList;
  if (tmp3 == null) {
    tmp12 = { type: widgetType };
    const obj2 = { type: widgetType };
  }
  const obj3 = { games: items1 };
  const merged = Object.assign(tmp12);
  const baseGameWidget = new BaseGameWidget(obj3);
  const tmp11Result = tmp11(baseGameWidget);
  const obj4 = WidgetActionCreatorsDefault;
  obj4.setPendingWidgets(tmp11Result);
  const useGame = tmp4(9302).useGame;
  const items2 = [game.gameId];
  const many = useGame.fetchMany(items2);
  return true;
}
export { reorderMovableWidgets };
export function reorderWidgets(dragIndex, dropIndex) {
  reorderMovableWidgets(() => true, dragIndex, dropIndex);
}
export function reorderGamesInWidget(widgetType, arg1, arg2) {
  const tmp2 = findGameWidget(widgetType);
  if (null != tmp2) {
    if (null != tmp2.games) {
      if (arg1 !== arg2) {
        const items = [];
        HermesBuiltin.arraySpread(items, tmp2.games, 0);
        if (arg1 >= 0) {
          if (arg1 < items.length) {
            if (arg2 >= 0) {
              if (arg2 < items.length) {
                items.splice(arg2, 0, _slicedToArray(items.splice(arg1, 1), 1)[0]);
                const obj = { games: items };
                const BaseGameWidget = UserProfileGameWidgetTypes.BaseGameWidget;
                const merged = Object.assign(tmp2);
                const self = this;
                const self2 = this;
                const baseGameWidget = new BaseGameWidget(obj);
                const tmp18 = replaceWidgetInList(baseGameWidget);
                const obj2 = WidgetActionCreatorsDefault;
                obj2.setPendingWidgets(tmp18);
              }
            }
          }
        }
      }
    }
  }
}
export function setGameOrderInWidget(widgetType, items) {
  const tmp = findGameWidget(widgetType);
  if (null != tmp) {
    if (null != tmp.games) {
      const _Map = Map;
      const self3 = this;
      const self4 = this;
      const obj3 = _modDef12;
      const uniqByResult = obj3.uniqBy(tmp.games, "gameId");
      map = new Map(uniqByResult.map((gameId) => {
        const items = [gameId.gameId, gameId];
        return items;
      }));
      const flatMapResult = items.flatMap((item) => {
        let items = map.get(item);
        if (items == null) {
          items = [];
        }
        return items;
      });
      const tmp13 = importDefault;
      if (flatMapResult.length === map.size) {
        const _Set = Set;
        const self5 = this;
        const self6 = this;
        set = new Set(items);
        if (set.size === items.length) {
          const obj = { games: flatMapResult };
          const BaseGameWidget = UserProfileGameWidgetTypes.BaseGameWidget;
          const merged = Object.assign(tmp);
          const self = this;
          const self2 = this;
          const baseGameWidget = new BaseGameWidget(obj);
          const tmp13Result = tmp13(14840);
          tmp13Result.setPendingWidgets(replaceWidgetInList(baseGameWidget));
        }
      }
    }
  }
}
export function removePendingGameFromWidget(widgetType, arg1) {
  let closure_0 = arg1;
  const tmp = findGameWidget(widgetType);
  if (null != tmp) {
    const arr = null != tmp.games ? tmp.games : [];
    const found = arr.filter((gameId) => gameId.gameId !== closure_0);
    const obj = { games: found };
    const BaseGameWidget = UserProfileGameWidgetTypes.BaseGameWidget;
    const merged = Object.assign(tmp);
    const self = this;
    const self2 = this;
    const baseGameWidget = new BaseGameWidget(obj);
    const tmp12 = replaceWidgetInList(baseGameWidget);
    const obj2 = WidgetActionCreatorsDefault;
    obj2.setPendingWidgets(tmp12);
  }
}
export function isGameLimitReached(widget) {
  const type = widget.type;
  let num = 0;
  if (type in GameWidgetLimits.GAME_WIDGET_LIMITS_BY_TYPE) {
    num = GameWidgetLimits.GAME_WIDGET_LIMITS_BY_TYPE[type];
  }
  return widget.games.length >= num;
}
export function isGameAllowedInGameWidgets(contentClassification) {
  const obj = utils;
  const result = obj.isAgeRestrictedContentClassification(contentClassification.contentClassification);
  let tmp4 = !result;
  if (tmp4) {
    const GAME_WIDGET_BANNED_APPLICATION_IDS = GameWidgetLimits.GAME_WIDGET_BANNED_APPLICATION_IDS;
    tmp4 = !GAME_WIDGET_BANNED_APPLICATION_IDS.has(contentClassification.id);
  }
  return tmp4;
}
