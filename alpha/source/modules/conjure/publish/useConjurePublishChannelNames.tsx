// Module ID: 19558
// Function ID: 19559
// Name: useConjurePublishChannelNames
// Dependencies: [32, 5329, 5262, 5330, 5340, 1392, 5552, 19554, 7999, 1071, 560, 8026, 6022, 15157, 19559, 19557, 19556, 504, 12, 2]
// Exports: clearConjurePublishChannelEdits, clearInvalidConjurePublishChannelEdits, default, readConjurePublishChannelRenames, setConjurePublishChannelEdit, useConjurePublishChannelEditState

// Module 19558 (useConjurePublishChannelNames)
import Constants from "Constants" /* 1071 */;
import ConjureProjectStore2 from "ConjureProjectStore" /* 5552 */;
import conjureAppInServer from "conjureAppInServer" /* 8026 */;
import conjureAppChannelNameDefault from "conjureAppChannelName" /* 15157 */;
import conjurePublishChanges from "conjurePublishChanges" /* 19556 */;
import conjureViewPlacement from "conjureViewPlacement" /* 19557 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import GuildChannelStore from "GuildChannelStore" /* 5329 */;
import GuildStore from "GuildStore" /* 5262 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import RelationshipStore from "RelationshipStore" /* 5340 */;
import UserStore from "UserStore" /* 1392 */;
import ConjurePendingViewPlacementStore from "ConjurePendingViewPlacementStore" /* 19554 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7999 */;
import module_560 from "module_560" /* 560 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ConjureProjectStore = ConjureProjectStore2;
let _require, changed, editsByProjectId, map, set;

const f120994 = (isObfuscated) => {
  let canResult = !isObfuscated.isObfuscated();
  isObfuscated.isObfuscated();
  if (canResult) {
    canResult = closure_1_6.can(constants.VIEW_CHANNEL, isObfuscated);
  }
  if (canResult) {
    canResult = closure_1_6.can(constants.MANAGE_CHANNELS, isObfuscated);
  }
  return canResult;
};
const f120995 = (id) => {
  let obj2;
  const obj = { id: id.id, name: obj2.computeChannelName(id, closure_1_8, closure_1_7) };
  obj2 = closure_1_0(closure_1_2[12]);
  return obj;
};
function computeChannelNames(stateFromStores, views, app_channels, arg3, arg4) {
  let closure_0;
  let tmp35;
  _require = arg3;
  let closure_1 = arg4;
  views = undefined;
  if (views != null) {
    views = views.views;
  }
  set = null;
  if (null != app_channels) {
    const _Set = Set;
    app_channels = app_channels.app_channels;
    const self = this;
    const self2 = this;
    set = new Set(app_channels.map((name) => closure_1(views[13])(name.name)));
  }
  let found;
  if (views != null) {
    const appChannels = views.mounts.appChannels;
    found = appChannels.filter((id) => {
      id = id.id;
      const name = id.name;
      const hasItem = closure_0.includes(id);
      let tmp2 = !hasItem;
      if (tmp2) {
        let placed;
        const obj = set;
        if (null != set) {
          placed = obj.has(conjureAppChannelNameDefault(name));
        } else {
          placed = views.placed;
          if (!placed) {
            const renamableAppChannelIds = views.renamableAppChannelIds;
            let hasItem1;
            if (renamableAppChannelIds != null) {
              hasItem1 = renamableAppChannelIds.includes(id);
            }
            placed = hasItem1;
          }
        }
        tmp2 = placed;
      }
      return tmp2;
    });
  }
  if (found == null) {
    found = [];
  }
  let found1;
  if (stateFromStores != null) {
    found1 = stateFromStores.filter((id) => {
      id = id.id;
      let hasItem;
      if (views != null) {
        const renamableAppChannelIds = views.renamableAppChannelIds;
        if (renamableAppChannelIds != null) {
          hasItem = renamableAppChannelIds.includes(id);
        }
      }
      if (hasItem) {
        hasItem = found.some((id) => id.id === id);
      }
      return hasItem;
    });
  }
  if (found1 == null) {
    found1 = [];
  }
  if (null != stateFromStores) {
    if (null != views) {
      let found2;
      if (0 !== views.views.length) {
        let newAppChannels;
        if (views != null) {
          newAppChannels = views.newAppChannels;
        }
        if (newAppChannels == null) {
          newAppChannels = [];
        }
        found2 = newAppChannels.filter((item) => {
          let hasItem = null == set;
          const obj = set;
          if (!hasItem) {
            hasItem = obj.has(item);
          }
          return hasItem;
        });
      }
      const mapped = found1.map((item) => {
        let id;
        let name;
        ({ id, name } = item);
        let str = closure_1[id];
        const obj = { id };
        if (str == null) {
          str = name;
        }
        const tmp = conjureAppChannelNameDefault;
        const tmpResult = tmp(str.trim());
        const entry = { key: id, value: str, slug: tmpResult, changed: str !== name && tmpResult !== name };
        const merged = Object.assign(entry);
        return obj;
      });
      const mapped1 = found2.map((proposedName) => {
        const obj = { proposedName };
        const combined = "added:" + proposedName;
        let str = closure_1[combined];
        if (str == null) {
          str = proposedName;
        }
        const tmp2 = conjureAppChannelNameDefault;
        const tmp2Result = tmp2(str.trim());
        const entry = { key: combined, value: str, slug: tmp2Result, changed: str !== proposedName && tmp2Result !== proposedName };
        const merged = Object.assign(entry);
        return obj;
      });
      const items = [];
      HermesBuiltin.arraySpread(items, mapped1, HermesBuiltin.arraySpread(items, mapped, 0));
      const found3 = found.filter((id) => {
        id = id.id;
        return !mapped.some((id) => id.id === id);
      });
      const mapped2 = found3.map((name) => closure_1(views[13])(name.name));
      const _Map = Map;
      const self3 = this;
      const self4 = this;
      map = new Map();
      for (const item10072 of items) {
        let iter = item10072;
        if (item10072.changed) {
          let _Set2 = Set;
          let self5 = this;
          let self6 = this;
          let set1 = new Set(mapped2);
          let obj2 = set1;
          for (const item10085 of items) {
            if (item10085.key !== iter.key) {
              let addResult = obj2.add(tmp20.slug);
            }
            continue;
          }
          let tmp27 = require("useConjureViewPlacement");
          let conjureAppChannelNameErrorMessage = tmp27.conjureAppChannelNameErrorMessage;
          let obj3 = require("conjureViewPlacement");
          let str = iter.value;
          let result = conjureAppChannelNameErrorMessage(obj3.conjureAppChannelNameError(str.trim(), obj2));
          if (null != result) {
            let result1 = map.set(iter.key, tmp31);
          }
        }
        continue;
      }
      const found4 = items.filter((changed) => {
        changed = changed.changed && !map.has(changed.key);
        return changed;
      });
      const mapped3 = found4.map((item) => {
        let obj;
        if ("id" in item) {
          const obj3 = { id: null, name: null };
          ({ id: obj2.id, slug: obj2.name } = item);
          obj = obj3;
        } else {
          obj = { from: null, name: null };
          ({ proposedName: obj.from, slug: obj.name } = item);
        }
        return obj;
      });
      let obj = { existing: mapped, added: mapped1, errors: map, renames: tmp35, blocked: map.size > 0 };
      tmp35 = undefined;
      if (mapped3.length > 0) {
        tmp35 = mapped3;
      }
      return obj;
    }
  }
  found2 = [];
}
const isProjectOwner = ConjureProjectStore2.isProjectOwner;
const Permissions = Constants.Permissions;
let closure_14 = {};
let closure_15 = module_560.create(() => ({ editsByProjectId: {} }));
let result = size.fileFinishedImporting("modules/conjure/publish/useConjurePublishChannelNames.tsx");

export default function useConjurePublishChannelNames(arg0, views, viewPlacement, arg3) {
  let added;
  let blocked;
  let closure_0;
  let existing;
  let renames;
  const f121009 = (proposedName) => {
    let state;
    let value;
    const items = [proposedName.proposedName, ];
    const key = proposedName.key;
    let obj = {
      value: proposedName.value,
      error: value,
      onChange(arg0) {
        let closure_1 = key;
        let closure_2 = arg0;
        state.setState((editsByProjectId) => {
          editsByProjectId = editsByProjectId.editsByProjectId;
          const obj = {};
          const merged = Object.assign(editsByProjectId);
          let tmp3 = editsByProjectId[closure_0];
          const tmp2 = closure_0;
          if (tmp3 == null) {
            tmp3 = closure_2_14;
          }
          const obj3 = {};
          const obj2 = { editsByProjectId: obj };
          const merged1 = Object.assign(tmp3);
          obj3[closure_1] = closure_2;
          obj[tmp2] = obj3;
          return obj2;
        });
      }
    };
    value = closure_1.get(key);
    if (value == null) {
      value = null;
    }
    items[1] = obj;
    return items;
  };
  _require = arg0;
  let obj = require("get initialized");
  let items = [ConjureProjectStore, GuildStore, GuildChannelStore, PermissionStore, UserStore, RelationshipStore];
  const items1 = [arg0];
  const stateFromStores = obj.useStateFromStores(items, () => {
    const project = ConjureProjectStore.getProject(closure_0);
    let install_scope;
    if (project != null) {
      install_scope = project.install_scope;
    }
    let tmp3 = null;
    if ("guild" === install_scope) {
      tmp3 = null;
      if (null != project.guild_id) {
        const guild = GuildStore.getGuild(project.guild_id);
        let tmp6 = null;
        if (null != guild) {
          let mapped = null;
          if (isProjectOwner(project)) {
            mapped = null;
            if (PermissionStore.can(Permissions.MANAGE_CHANNELS, guild)) {
              const obj = conjureAppInServer;
              const result = obj.findConjureAppChannels(guild.id, project.application_id);
              const found = result.filter(f120994);
              mapped = found.map(f120995);
            }
          }
          tmp6 = mapped;
        }
        tmp3 = tmp6;
      }
    }
    return tmp3;
  }, items1, require("module_12").isEqual);
  let tmp2 = computeChannelNames(stateFromStores, views, viewPlacement, arg3, closure_15((arg0) => {
    let tmp = arg0.editsByProjectId[closure_0];
    if (tmp == null) {
      tmp = closure_14;
    }
    return tmp;
  }));
  ({ existing, added, errors: importDefault, renames } = tmp2);
  let obj2 = {
    existing: existing.map((id) => {
      let obj2;
      let value;
      const key = id.key;
      const obj = { id: id.id, input: obj2 };
      obj2 = {
        value: id.value,
        error: value,
        onChange(arg0) {
          let closure_1 = key;
          let closure_2 = arg0;
          state.setState((editsByProjectId) => {
            editsByProjectId = editsByProjectId.editsByProjectId;
            const obj = {};
            const merged = Object.assign(editsByProjectId);
            let tmp3 = editsByProjectId[closure_0];
            const tmp2 = closure_0;
            if (tmp3 == null) {
              tmp3 = closure_2_14;
            }
            const obj3 = {};
            const obj2 = { editsByProjectId: obj };
            const merged1 = Object.assign(tmp3);
            obj3[closure_1] = closure_2;
            obj[tmp2] = obj3;
            return obj2;
          });
        }
      };
      value = closure_1.get(key);
      if (value == null) {
        value = null;
      }
      return obj;
    }),
    added: new Map(added.map(f121009)),
    blocked,
    changed: null != renames && renames.length > 0,
    viewPlacement,
    renames
  };
  blocked = tmp2.blocked;
  new Map(added.map(f121009));
  return obj2;
};
export function setConjurePublishChannelEdit(arg0, arg1, arg2) {
  let closure_0 = arg0;
  let closure_1 = arg1;
  let closure_2 = arg2;
  closure_15.setState((editsByProjectId) => {
    editsByProjectId = editsByProjectId.editsByProjectId;
    const obj = {};
    const merged = Object.assign(editsByProjectId);
    let tmp3 = editsByProjectId[closure_0];
    const tmp2 = closure_0;
    if (tmp3 == null) {
      tmp3 = closure_2_14;
    }
    const obj3 = {};
    const obj2 = { editsByProjectId: obj };
    const merged1 = Object.assign(tmp3);
    obj3[closure_1] = closure_2;
    obj[tmp2] = obj3;
    return obj2;
  });
}
export function clearConjurePublishChannelEdits(c0) {
  let closure_0 = c0;
  closure_15.setState((editsByProjectId) => {
    editsByProjectId = editsByProjectId.editsByProjectId;
    const obj = { editsByProjectId: null };
    if (closure_0 in editsByProjectId) {
      const obj3 = {};
      const merged = Object.assign(editsByProjectId);
      delete obj2[tmp];
      obj.editsByProjectId = obj3;
      return obj;
    } else {
      obj.editsByProjectId = editsByProjectId;
      return obj;
    }
  });
}
export function readConjurePublishChannelRenames(c0) {
  const tmp = closure_15.getState().editsByProjectId[c0];
  if (null != tmp) {
    const _Object = Object;
    if (0 !== Object.keys(tmp).length) {
      const project = ConjureProjectStore.getProject(c0);
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(c0);
      const pending = ConjurePendingViewPlacementStore.getPending(c0);
      const obj4 = conjurePublishChanges;
      const result = obj4.conjurePublishChangesPlacement(project, publishStatus, pending);
      let views;
      const conjureViewPlacementForMissingViews = conjureViewPlacement.conjureViewPlacementForMissingViews;
      conjureViewPlacement;
      const obj3 = ConjureProjectStore;
      const tmp27 = require;
      if (publishStatus != null) {
        views = publishStatus.views;
      }
      const result1 = conjureViewPlacementForMissingViews(views);
      let mapped;
      if (result1 != null) {
        const appChannels = result1.dropped.appChannels;
        mapped = appChannels.map((id) => id.id);
      }
      if (mapped == null) {
        mapped = [];
      }
      const project1 = obj3.getProject(c0);
      let install_scope;
      if (project1 != null) {
        install_scope = project1.install_scope;
      }
      let tmp7 = null;
      if ("guild" === install_scope) {
        tmp7 = null;
        if (null != project1.guild_id) {
          const guild = GuildStore.getGuild(project1.guild_id);
          let tmp10 = null;
          if (null != guild) {
            let mapped1 = null;
            if (isProjectOwner(project1)) {
              mapped1 = null;
              if (PermissionStore.can(Permissions.MANAGE_CHANNELS, guild)) {
                const tmp27Result = tmp27(8026);
                const result2 = tmp27Result.findConjureAppChannels(guild.id, project1.application_id);
                const found = result2.filter(f120994);
                mapped1 = found.map(f120995);
              }
            }
            tmp10 = mapped1;
          }
          tmp7 = tmp10;
        }
      }
      const obj = { renames: null, blocked: null };
      ({ renames: obj2.renames, blocked: obj2.blocked } = computeChannelNames(tmp7, publishStatus, result, mapped, tmp));
      computeChannelNames(tmp7, publishStatus, result, mapped, tmp);
      return obj;
    }
  }
  return { renames: "formatToPlainString", blocked: null };
}
export function clearInvalidConjurePublishChannelEdits(arg0) {
  let closure_0;
  _require = arg0;
  let obj = closure_15;
  const tmp = closure_15.getState().editsByProjectId[arg0];
  if (null != tmp) {
    let _Object = Object;
    if (0 !== Object.keys(tmp).length) {
      let obj3 = ConjureProjectStore;
      const project = ConjureProjectStore.getProject(arg0);
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(arg0);
      const pending = ConjurePendingViewPlacementStore.getPending(arg0);
      const obj4 = require("conjurePublishChanges");
      const result = obj4.conjurePublishChangesPlacement(project, publishStatus, pending);
      let views;
      const conjureViewPlacementForMissingViews = require("conjureViewPlacement").conjureViewPlacementForMissingViews;
      require("conjureViewPlacement");
      const tmp27 = _require;
      if (publishStatus != null) {
        views = publishStatus.views;
      }
      const result1 = conjureViewPlacementForMissingViews(views);
      let mapped;
      if (result1 != null) {
        const appChannels = result1.dropped.appChannels;
        mapped = appChannels.map((id) => id.id);
      }
      if (mapped == null) {
        mapped = [];
      }
      const project1 = obj3.getProject(arg0);
      let install_scope;
      const tmp4 = computeChannelNames;
      if (project1 != null) {
        install_scope = project1.install_scope;
      }
      let tmp7 = null;
      if ("guild" === install_scope) {
        tmp7 = null;
        if (null != project1.guild_id) {
          let tmp8 = GuildStore;
          const guild = GuildStore.getGuild(project1.guild_id);
          let tmp10 = null;
          if (null != guild) {
            let tmp11 = isProjectOwner;
            let mapped1 = null;
            if (isProjectOwner(project1)) {
              mapped1 = null;
              if (PermissionStore.can(Permissions.MANAGE_CHANNELS, guild)) {
                const tmp27Result = tmp27(8026);
                const result2 = tmp27Result.findConjureAppChannels(guild.id, project1.application_id);
                const found = result2.filter(f120994);
                mapped1 = found.map(f120995);
              }
            }
            tmp10 = mapped1;
          }
          tmp7 = tmp10;
        }
      }
      const errors = tmp4(tmp7, publishStatus, result, mapped, tmp).errors;
      if (0 !== errors.size) {
        obj.setState((editsByProjectId) => {
          let tmp7;
          let tmp9;
          editsByProjectId = editsByProjectId.editsByProjectId;
          if (null == editsByProjectId[closure_0]) {
            return { editsByProjectId };
          } else {
            const obj3 = {};
            const _Object2 = Object;
            const entries = Object.entries(tmp);
            const tmp20 = entries[Symbol.iterator]();
            while (tmp20 !== undefined) {
              let tmp6 = _slicedToArray(tmp3, 2);
              [tmp7, tmp9] = tmp6;
              let tmp8 = tmp7;
              if (!errors.has(tmp7)) {
                obj3[tmp8] = tmp9;
              }
              continue;
            }
            const obj = {};
            const merged = Object.assign(editsByProjectId);
            const _Object = Object;
            if (0 === Object.keys(obj3).length) {
              delete obj[closure_0];
            } else {
              obj[closure_0] = obj3;
            }
            return { editsByProjectId: obj };
          }
        });
      }
    }
  }
}
export function useConjurePublishChannelEditState(arg0) {
  let closure_0;
  _require = arg0;
  let tmp = closure_15((arg0) => {
    let tmp = arg0.editsByProjectId[closure_0];
    if (tmp == null) {
      tmp = closure_14;
    }
    return tmp;
  });
  let closure_1 = tmp;
  let tmp3 = dependencyMap;
  let obj = require("get initialized");
  const items = [ConjureProjectStore, GuildStore, GuildChannelStore, PermissionStore, UserStore, RelationshipStore];
  const items1 = [arg0, tmp];
  const stateFromStores = obj.useStateFromStores(items, () => {
    let constants;
    let tmp = null;
    if (0 !== Object.keys(closure_1).length) {
      const project = ConjureProjectStore.getProject(closure_0);
      let install_scope;
      if (project != null) {
        install_scope = project.install_scope;
      }
      let tmp3 = null;
      if ("guild" === install_scope) {
        tmp3 = null;
        if (null != project.guild_id) {
          const guild = GuildStore.getGuild(project.guild_id);
          let tmp6 = null;
          if (null != guild) {
            let mapped = null;
            if (isProjectOwner(project)) {
              mapped = null;
              if (PermissionStore.can(Permissions.MANAGE_CHANNELS, guild)) {
                let obj = conjureAppInServer;
                const result = obj.findConjureAppChannels(guild.id, project.application_id);
                const found = result.filter(f120994);
                mapped = found.map(f120995);
              }
            }
            tmp6 = mapped;
          }
          tmp3 = tmp6;
        }
      }
      tmp = tmp3;
    }
    return tmp;
  }, items1, require("module_12").isEqual);
  let obj2 = require("get initialized");
  const items2 = [ConjurePublishStatusStore];
  const items3 = [arg0];
  const stateFromStores1 = obj2.useStateFromStores(items2, () => ConjurePublishStatusStore.getPublishStatus(closure_0), items3);
  const items4 = [ConjureProjectStore];
  const items5 = [arg0];
  const obj3 = require("get initialized");
  const stateFromStores2 = obj3.useStateFromStores(items4, () => ConjureProjectStore.getProject(closure_0), items5);
  const items6 = [ConjurePendingViewPlacementStore];
  const items7 = [arg0];
  const obj4 = require("get initialized");
  const stateFromStores3 = obj4.useStateFromStores(items6, () => ConjurePendingViewPlacementStore.getPending(closure_0), items7);
  if (0 === Object.keys(tmp).length) {
    return { changed: false, blocked: false };
  } else {
    const tmp2Result = require("conjurePublishChanges");
    let result = tmp2Result.conjurePublishChangesPlacement(stateFromStores2, stateFromStores1, stateFromStores3);
    let views;
    const conjureViewPlacementForMissingViews = require("conjureViewPlacement").conjureViewPlacementForMissingViews;
    require("conjureViewPlacement");
    const tmp17 = computeChannelNames;
    if (stateFromStores1 != null) {
      views = stateFromStores1.views;
    }
    const result1 = conjureViewPlacementForMissingViews(views);
    let mapped;
    if (result1 != null) {
      const appChannels = result1.dropped.appChannels;
      mapped = appChannels.map((id) => id.id);
    }
    if (mapped == null) {
      mapped = [];
    }
    const tmp17Result = tmp17(stateFromStores, stateFromStores1, result, mapped, tmp);
    const renames = tmp17Result.renames;
    let tmp16 = null != renames;
    const blocked = tmp17Result.blocked;
    if (tmp16) {
      tmp16 = renames.length > 0;
    }
    return { changed: tmp16, blocked };
  }
}
