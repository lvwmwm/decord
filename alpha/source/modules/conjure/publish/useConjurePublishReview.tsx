// Module ID: 19057
// Function ID: 19058
// Name: useConjurePublishReview
// Dependencies: [5, 32, 19, 5148, 5113, 5174, 1389, 5425, 19049, 7825, 1071, 19058, 19060, 19061, 19062, 504, 19063, 7815, 7846, 19051, 19064, 19052, 9200, 7813, 2]
// Exports: conjurePublishReviewRequest, default

// Module 19057 (useConjurePublishReview)
import ConjureProjectStore2 from "ConjureProjectStore" /* 5425 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7815 */;
import conjureAppInServer from "conjureAppInServer" /* 7846 */;
import ChannelPermissionsUtils from "ChannelPermissionsUtils" /* 9200 */;
import conjurePublishReview from "conjurePublishReview" /* 19051 */;
import useConjureAppIdentityDraftDefault from "useConjureAppIdentityDraft" /* 19058 */;
import useConjurePreviewDevicePermissionsDefault from "useConjurePreviewDevicePermissions" /* 19061 */;
import useConjurePublishRemixDefault from "useConjurePublishRemix" /* 19062 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import GuildRoleStore from "GuildRoleStore" /* 5148 */;
import GuildStore from "GuildStore" /* 5113 */;
import PermissionStore from "PermissionStore" /* 5174 */;
import UserStore_mod from "UserStore" /* 1389 */;
import ConjurePendingViewPlacementStore from "ConjurePendingViewPlacementStore" /* 19049 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7825 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ConjureProjectStore = ConjureProjectStore2;
let _require, c5, c6, closure_1, closure_2, constants, constants2, dependencyMap, importDefault;

let closure_14;
let closure_15;
let tmp;
const useConjureViewPlacementDefault = tmp(19064);
let UserStore = UserStore_mod;
const isProjectOwner = ConjureProjectStore2.isProjectOwner;
({ ChannelTypes: closure_14, Permissions: closure_15 } = Constants);
let result = size.fileFinishedImporting("modules/conjure/publish/useConjurePublishReview.tsx");

export default function useConjurePublishReview(id, arg1) {
  let appChannels;
  let length;
  let result1;
  let result2;
  let saving;
  let tmp14;
  let tmp15;
  let tmp36;
  let tmp37;
  let tmp38;
  let user;
  _require = id;
  importDefault = arg1;
  let obj = function _save() {
    obj = _asyncToGenerator(async function(arg0, value) {
      let c0;
      let obj3;
      let skipInvalidName;
      let closure_0 = arg0;
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let c4;
        try {
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_2 = tmp;
              closure_1 = tmp4;
              c0 = undefined;
              skipInvalidName = undefined;
              ({ publishing: c0, skipInvalidName } = closure_0);
              if (skipInvalidName === undefined) {
                skipInvalidName = false;
              }
              closure_2 = undefined;
              c5 = 1;
              c6 = 1;
              return { value: "format", done: null };
            }
          } else {
            if (1 === c5) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c6 = 3;
                const obj5 = { value, done: true };
                return obj5;
              } else {
                const tmp75 = closure_130_5;
                if (!tmp75) {
                  closure_2 = null == closure_130_9;
                  closure_130_6(true);
                  c4 = 1;
                  let tmp36 = closure_130_7;
                  if (tmp36) {
                    const changed = closure_2 && closure_130_8 !== closure_130_0.name || closure_130_2.changed;
                    tmp36 = changed;
                  }
                  if (tmp36) {
                    let obj8;
                    const obj6 = {};
                    const updateProjectSettings = closure_0(closure_2[23]).updateProjectSettings;
                    const id = closure_130_0.id;
                    const tmp48 = closure_0(closure_2[23]);
                    const merged = Object.assign(closure_130_2.changes);
                    const tmp53 = closure_2;
                    if (tmp53) {
                      const obj7 = { name: closure_130_8 };
                      obj8 = obj7;
                    } else {
                      obj8 = {};
                    }
                    const merged1 = Object.assign(obj8);
                    c5 = 4;
                    c6 = 1;
                    const obj9 = { value: updateProjectSettings(id, obj6), done: false };
                    return obj9;
                  }
                }
                c6 = 3;
                return { value: false, done: true };
              }
            } else if (2 === c5) {
              c4 = 0;
              closure_130_6(false);
              throw closure_3;
            } else {
              if (3 === c5) {
                if (arg0 === 1) {
                  c6 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c4 = 0;
                  closure_130_6(false);
                  c6 = 3;
                  const obj10 = { value, done: true };
                  return obj10;
                } else if (value) {
                  const tmp8 = c0 && null != closure_130_12;
                  if (tmp8) {
                    c5 = 5;
                    c6 = 1;
                    const obj11 = { value: obj3.approveConjureBotPermissions(closure_130_0.id, closure_130_12), done: false };
                    obj3 = closure_0(closure_2[23]);
                    return obj11;
                  }
                } else {
                  const _Error = Error;
                  const self = this;
                  const self2 = this;
                  const error = new Error("Saving who can make a copy failed");
                  throw error;
                }
              } else if (4 === c5) {
                if (arg0 === 1) {
                  c6 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c4 = 0;
                  closure_130_6(false);
                  c6 = 3;
                  const obj12 = { value, done: true };
                  return obj12;
                }
              } else if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 0;
                closure_130_6(false);
                c6 = 3;
                obj = { value, done: true };
                return obj;
              }
              c4 = 0;
              closure_130_6(false);
              c6 = 3;
              return { value: true, done: true };
            }
            c5 = 3;
            c6 = 1;
            const obj13 = { value: closure_130_3.save(), done: false };
            return obj13;
          }
        } catch (tmp60) {
          closure_3 = tmp60;
          if (0 === c4) {
            c6 = 3;
            throw tmp60;
          } else {
            c5 = 2;
          }
        }
      }
    });
    return obj(...arguments);
  };
  const tmp2 = dependencyMap;
  let tmp = importDefault;
  const tmp3 = useConjureAppIdentityDraftDefault(id.id);
  dependencyMap = tmp3;
  const tmp4 = _require;
  obj = require("useConjureManagedCopy");
  const isConjureManagedCopy = obj.useIsConjureManagedCopy(id.id);
  const tmp6 = useConjurePreviewDevicePermissionsDefault(id.id);
  const tmp7 = useConjurePublishRemixDefault(id.id);
  let closure_3 = tmp7;
  let obj2 = require("get initialized");
  let items = [result2];
  const items1 = [id.id];
  const stateFromStores = obj2.useStateFromStores(items, () => ConjurePublishStatusStore.getPublishStatus(user.id), items1);
  let obj3 = saving;
  const tmp9 = stateFromStores(saving.useState(id.name), 2);
  const tmp10 = tmp9[1];
  const tmp11 = stateFromStores(saving.useState(false), 2);
  saving = tmp11[0];
  let closure_6 = tmp11[1];
  [tmp14, tmp15] = stateFromStores(saving.useState(false), 2);
  const tmp13 = stateFromStores(saving.useState(false), 2);
  const tmp16 = result1(id);
  let closure_7 = tmp16;
  const trimmed = str.trim();
  let result = null;
  if (tmp16) {
    const tmp4Result = tmp4(19063);
    result = tmp4Result.conjureProjectNameError(trimmed);
  }
  UserStore = result;
  let closure_10 = tmp19;
  const items2 = [closure_10];
  const items3 = [id.id];
  const tmp4Result10 = tmp4(504);
  const stateFromStores1 = tmp4Result10.useStateFromStores(items2, () => ConjureProjectStore.getIntegrationStatus(user.id), items3);
  const tmp4Result11 = tmp4(7815);
  result1 = tmp4Result11.conjurePendingBotPermissions(stateFromStores1);
  const items4 = [closure_7, closure_6, trimmed];
  const items5 = [tmp19, arg1, result1, id];
  const tmp4Result12 = tmp4(504);
  const stateFromStores2 = tmp4Result12.useStateFromStores(items4, () => {
    let guild = null;
    if (closure_10) {
      guild = null;
      if (null != closure_1) {
        guild = GuildStore.getGuild(tmp2);
      }
    }
    result = null;
    if (null != guild) {
      result = null;
      if (null != result1) {
        result = null;
        if (PermissionStore.can(constants2.MANAGE_GUILD, guild)) {
          obj = conjureAppInServer;
          result = obj.conjureChangeableBotPermissions(user, guild, tmp5);
        }
      }
    }
    return result;
  }, items5);
  const items6 = [stateFromStores2];
  const memo = obj3.useMemo(() => {
    let items;
    if (null == stateFromStores2) {
      items = [];
    } else {
      obj = conjureBotPermissions;
      items = obj.conjureBotPermissionNames(tmp);
    }
    return items;
  }, items6);
  const tmp4Result13 = tmp4(19051);
  result2 = tmp4Result13.conjurePublishReviewReason(id, stateFromStores, stateFromStores2);
  const items7 = [stateFromStores2];
  const items8 = [id.id];
  const tmp4Result14 = tmp4(504);
  const stateFromStores3 = tmp4Result14.useStateFromStores(items7, () => ConjurePendingViewPlacementStore.getPending(user.id), items8);
  const tmp28 = useConjureViewPlacementDefault(id, stateFromStores, stateFromStores3);
  let tmp29 = null != tmp28;
  constants = tmp29;
  const items9 = [id, stateFromStores, result2, tmp29];
  const memo1 = obj3.useMemo(() => {
    obj = conjurePublishReview;
    result = obj.conjurePublishIncludes(user, stateFromStores, result2);
    result1 = result;
    if (constants) {
      const tmpResult = conjurePublishReview;
      result1 = tmpResult.conjureIncludesBesideViews(result);
    }
    return result1;
  }, items9);
  const tmp23 = trimmed;
  if (stateFromStores != null) {
    const views = stateFromStores.views;
    if (views != null) {
      appChannels = views.mounts.appChannels;
    }
  }
  if (null == tmp28) {
    length = memo1.filter((creates) => creates.creates).length;
  } else {
    const conjureViewPlacementCreatedChannels = tmp4(19052).conjureViewPlacementCreatedChannels;
    const draft = tmp28.draft;
    tmp4(19052);
    if (appChannels == null) {
      appChannels = [];
    }
    length = conjureViewPlacementCreatedChannels(draft, appChannels);
  }
  let tmp31 = length > 0 && "guild" === id.install_scope && id.guild_id === arg1;
  let tmp32 = null;
  if (tmp16) {
    tmp32 = null;
    if (tmp31) {
      tmp32 = arg1;
    }
  }
  constants2 = tmp32;
  const items10 = [tmp22, tmp23];
  const items11 = [tmp32];
  const tmp4Result16 = tmp4(504);
  const stateFromStores4 = tmp4Result16.useStateFromStores(items10, () => {
    let guild = null;
    if (null != constants2) {
      guild = GuildStore.getGuild(tmp);
    }
    let canResult = null != guild && PermissionStore.can(constants2.MANAGE_CHANNELS, guild);
    if (canResult) {
      const canCreatePrivateChannel = ChannelPermissionsUtils.canCreatePrivateChannel;
      const GUILD_APP = constants.GUILD_APP;
      ChannelPermissionsUtils;
      const canResult1 = PermissionStore.can(constants2.VIEW_CHANNEL, guild);
      canResult = canCreatePrivateChannel(GUILD_APP, canResult1, PermissionStore.can(constants2.CONNECT, guild));
    }
    return canResult;
  }, items11);
  const items12 = [tmp22];
  const items13 = [arg1];
  const tmp4Result17 = tmp4(504);
  const stateFromStores5 = tmp4Result17.useStateFromStores(items12, () => {
    let guild = null;
    if (null != closure_1) {
      guild = GuildStore.getGuild(tmp);
    }
    return guild;
  }, items13);
  const items14 = [UserStore];
  const tmp4Result18 = tmp4(504);
  const stateFromStores6 = tmp4Result18.useStateFromStores(items14, () => UserStore.getCurrentUser());
  let obj4 = {
    projectId: id.id,
    reason: result2,
    personal: "user" === id.install_scope,
    editable: tmp16,
    managedCopy: isConjureManagedCopy,
    identity: tmp3,
    name: str,
    setName: tmp10,
    nameError: result,
    includes: memo1,
    placement: tmp28,
    appChannelsPrivate: tmp36,
    placedChannelsPrivate: tmp37,
    appChannelsPrivateDenied: tmp31,
    devicePermissions: tmp6,
    botPermissions: memo,
    remix: tmp7,
    destination: tmp38,
    saving,
    save(arg0) {
      return obj(...arguments);
    }
  };
  tmp36 = null;
  if (stateFromStores4) {
    tmp36 = null;
    if (null == tmp28) {
      let obj5 = { isPrivate: tmp14, setPrivate: tmp15, shared: length > 1 };
      tmp36 = obj5;
    }
  }
  tmp37 = null;
  if (stateFromStores4) {
    tmp37 = null;
    if (null != tmp28) {
      tmp37 = null;
      if (tmp28.createdAppChannels.length > 0) {
        let obj6 = { channels: null, setPrivate: null };
        ({ createdAppChannels: obj15.channels, setAppChannelPrivate: obj15.setPrivate } = tmp28);
        tmp37 = obj6;
      }
    }
  }
  if (tmp31) {
    tmp31 = !stateFromStores4;
  }
  if ("user" === id.install_scope) {
    let tmp39 = null;
    if (null != stateFromStores6) {
      let obj7 = { type: "account", user: stateFromStores6 };
      tmp39 = obj7;
    }
    tmp38 = tmp39;
  } else {
    tmp38 = null;
    if (null != stateFromStores5) {
      let obj8 = { type: "server", guild: stateFromStores5 };
      tmp38 = obj8;
    }
  }
  return obj4;
};
export function conjurePublishReviewRequest(arg0) {
  let appChannelsPrivate;
  let obj3;
  let placement;
  ({ appChannelsPrivate, placement } = arg0);
  let wire;
  if (placement != null) {
    wire = placement.wire;
  }
  if (wire == null) {
    wire = null;
  }
  let flag;
  if (wire != null) {
    const app_channels = wire.app_channels;
    flag = app_channels.some((item) => item.private);
  }
  if (flag == null) {
    flag = false;
  }
  let isPrivate;
  if (appChannelsPrivate != null) {
    isPrivate = appChannelsPrivate.isPrivate;
  }
  if (!isPrivate) {
    isPrivate = flag;
  }
  const obj = { appChannelsPrivate: isPrivate };
  if (null != wire) {
    obj3 = { viewMounts: wire };
    const obj2 = { viewMounts: wire };
  } else {
    obj3 = {};
  }
  const merged = Object.assign(obj3);
  return obj;
}
