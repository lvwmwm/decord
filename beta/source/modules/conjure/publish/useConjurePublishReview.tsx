// Module ID: 18916
// Function ID: 18917
// Name: useConjurePublishReview
// Dependencies: [5, 32, 19, 5092, 5057, 5118, 1389, 5370, 7765, 1071, 5371, 18917, 18919, 18920, 18921, 504, 18922, 7798, 7786, 18910, 18923, 18911, 9129, 7756, 2]
// Exports: conjurePublishReviewRequest, default

// Module 18916 (useConjurePublishReview)
import ConjureProjectStore2 from "ConjureProjectStore" /* 5370 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5371 */;
import conjureAppInServer from "conjureAppInServer" /* 7786 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7798 */;
import ChannelPermissionsUtils from "ChannelPermissionsUtils" /* 9129 */;
import conjurePublishReview from "conjurePublishReview" /* 18910 */;
import useConjureAppIdentityDraftDefault from "useConjureAppIdentityDraft" /* 18917 */;
import useConjurePreviewDevicePermissionsDefault from "useConjurePreviewDevicePermissions" /* 18920 */;
import useConjurePublishRemixDefault from "useConjurePublishRemix" /* 18921 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import GuildRoleStore from "GuildRoleStore" /* 5092 */;
import GuildStore from "GuildStore" /* 5057 */;
import PermissionStore from "PermissionStore" /* 5118 */;
import UserStore_mod from "UserStore" /* 1389 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7765 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ConjureProjectStore = ConjureProjectStore2;
let _require, c5, closure_2, constants, dependencyMap, importDefault;

let closure_14;
let map1;
let tmp;
const useConjureViewPlacementDefault = tmp(18923);
let UserStore = UserStore_mod;
const isProjectOwner = ConjureProjectStore2.isProjectOwner;
({ ChannelTypes: map1, Permissions: closure_14 } = Constants);
let items = ["app_channel", ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY, ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL];
const set = new Set(items);
let result = size.fileFinishedImporting("modules/conjure/publish/useConjurePublishReview.tsx");

export default function useConjurePublishReview(id, arg1) {
  let appChannels;
  let closure_1;
  let length;
  let result1;
  let saving;
  let stateFromStores2;
  let tmp14;
  let tmp15;
  let tmp35;
  let tmp36;
  let tmp37;
  let user;
  _require = id;
  importDefault = arg1;
  let obj = function _save() {
    obj = _asyncToGenerator(async function(arg0, value) {
      let publishing;
      let self;
      let closure_0 = arg0;
      if (1 === c5) {
        if (arg0 === 1) {
          let c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          self = closure_130_5;
          if (!self) {
            if (null == closure_130_9) {
              closure_130_6(true);
              self = closure_2;
              let c4 = 1;
              let tmp33 = closure_130_7;
              if (tmp33) {
                self = closure_130_8 !== closure_130_0.name || closure_130_2.changed;
                tmp33 = self;
              }
              if (tmp33) {
                const obj6 = { name: closure_130_8 };
                const updateProjectSettings = closure_0(closure_2[23]).updateProjectSettings;
                const id = closure_130_0.id;
                const tmp39 = closure_0(closure_2[23]);
                const merged = Object.assign(closure_130_2.changes);
                self = updateProjectSettings(id, obj6);
                c5 = 3;
                c6 = 1;
                const obj7 = { value: self, done: false };
                return obj7;
              }
            }
          }
          c6 = 3;
          return { value: false, done: true };
        }
      } else if (2 === c5) {
        c4 = 0;
        self = closure_130_6(false);
        throw closure_3;
      } else if (3 === c5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          closure_130_6(false);
          c6 = 3;
          const obj8 = { value, done: true };
          return obj8;
        }
      } else {
        if (4 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            closure_130_6(false);
            c6 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } else if (value) {
            let tmp11 = publishing;
            if (tmp11) {
              self = closure_130_12;
              tmp11 = null != closure_130_12;
            }
            if (tmp11) {
              const obj2 = closure_0(closure_2[23]);
              self = obj2.approveConjureBotPermissions(closure_130_0.id, closure_130_12);
              c5 = 5;
              c6 = 1;
              const obj10 = { value: self, done: false };
              return obj10;
            }
          } else {
            const _Error = Error;
            self = this;
            const self2 = this;
            const error = new Error("Saving who can make a copy failed");
            throw error;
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
      self = closure_130_3.save();
      await self;
      closure_2 = tmp;
      publishing = closure_0.publishing;
      return "formatToPlainString";
    });
    return obj(...arguments);
  };
  const tmp2 = dependencyMap;
  const tmp = importDefault;
  const tmp3 = useConjureAppIdentityDraftDefault(id.id);
  dependencyMap = tmp3;
  obj = require("useConjureManagedCopy");
  const isConjureManagedCopy = obj.useIsConjureManagedCopy(id.id);
  const tmp6 = useConjurePreviewDevicePermissionsDefault(id.id);
  const tmp7 = useConjurePublishRemixDefault(id.id);
  let closure_3 = tmp7;
  let obj2 = require("get initialized");
  let items = [stateFromStores2];
  const items1 = [id.id];
  const stateFromStores = obj2.useStateFromStores(items, () => ConjurePublishStatusStore.getPublishStatus(user.id), items1);
  const obj3 = saving;
  const tmp9 = stateFromStores(saving.useState(id.name), 2);
  const tmp10 = tmp9[1];
  let tmp11 = stateFromStores(saving.useState(false), 2);
  saving = tmp11[0];
  let closure_6 = tmp11[1];
  [tmp14, tmp15] = stateFromStores(saving.useState(false), 2);
  const tmp13 = stateFromStores(saving.useState(false), 2);
  const tmp16 = result1(id);
  let closure_7 = tmp16;
  const trimmed = str.trim();
  let result = null;
  if (tmp16) {
    const tmp4Result = require("conjureProjectNameError");
    result = tmp4Result.conjureProjectNameError(trimmed);
  }
  UserStore = result;
  let closure_10 = tmp19;
  const items2 = [closure_10];
  const items3 = [id.id];
  const tmp4Result9 = require("get initialized");
  const stateFromStores1 = tmp4Result9.useStateFromStores(items2, () => ConjureProjectStore.getIntegrationStatus(user.id), items3);
  const tmp4Result10 = require("conjureBotPermissions");
  result1 = tmp4Result10.conjurePendingBotPermissions(stateFromStores1);
  const items4 = [closure_7, closure_6, trimmed];
  const items5 = [tmp19, arg1, result1, id];
  const tmp4Result11 = require("get initialized");
  stateFromStores2 = tmp4Result11.useStateFromStores(items4, () => {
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
        if (PermissionStore.can(constants.MANAGE_GUILD, guild)) {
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
  const tmp4Result12 = require("conjurePublishReview");
  const result2 = tmp4Result12.conjurePublishReviewReason(id, stateFromStores, stateFromStores2);
  const tmp27 = useConjureViewPlacementDefault(id, stateFromStores);
  constants = tmp28;
  const items7 = [id, stateFromStores, result2, tmp28];
  const memo1 = obj3.useMemo(() => {
    obj = conjurePublishReview;
    result = obj.conjurePublishIncludes(user, stateFromStores, result2);
    let found = result;
    if (constants) {
      found = result.filter((icon) => !set.has(icon.icon));
    }
    return found;
  }, items7);
  const tmp23 = trimmed;
  if (stateFromStores != null) {
    const views = stateFromStores.views;
    if (views != null) {
      appChannels = views.mounts.appChannels;
    }
  }
  if (null == tmp27) {
    length = memo1.filter((creates) => creates.creates).length;
  } else {
    const conjureViewPlacementCreatedChannels = tmp4(18911).conjureViewPlacementCreatedChannels;
    const draft = tmp27.draft;
    require("conjureViewPlacement");
    if (appChannels == null) {
      appChannels = [];
    }
    length = conjureViewPlacementCreatedChannels(draft, appChannels);
  }
  let tmp30 = length > 0 && "guild" === id.install_scope && id.guild_id === arg1;
  let tmp31 = null;
  if (tmp16) {
    tmp31 = null;
    if (tmp30) {
      tmp31 = arg1;
    }
  }
  let closure_15 = tmp31;
  const items8 = [tmp22, tmp23];
  const items9 = [tmp31];
  const tmp4Result14 = require("get initialized");
  const stateFromStores3 = tmp4Result14.useStateFromStores(items8, () => {
    let guild = null;
    if (null != closure_15) {
      guild = GuildStore.getGuild(tmp);
    }
    let canResult = null != guild && PermissionStore.can(constants.MANAGE_CHANNELS, guild);
    if (canResult) {
      const canCreatePrivateChannel = ChannelPermissionsUtils.canCreatePrivateChannel;
      const GUILD_APP = map1.GUILD_APP;
      ChannelPermissionsUtils;
      const canResult1 = PermissionStore.can(constants.VIEW_CHANNEL, guild);
      canResult = canCreatePrivateChannel(GUILD_APP, canResult1, PermissionStore.can(constants.CONNECT, guild));
    }
    return canResult;
  }, items9);
  const items10 = [tmp22];
  const items11 = [arg1];
  const tmp4Result15 = require("get initialized");
  const stateFromStores4 = tmp4Result15.useStateFromStores(items10, () => {
    let guild = null;
    if (null != closure_1) {
      guild = GuildStore.getGuild(tmp);
    }
    return guild;
  }, items11);
  const items12 = [UserStore];
  const tmp4Result16 = require("get initialized");
  const stateFromStores5 = tmp4Result16.useStateFromStores(items12, () => UserStore.getCurrentUser());
  const obj4 = {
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
    placement: tmp27,
    appChannelsPrivate: tmp35,
    appChannelsPrivateDenied: tmp30,
    devicePermissions: tmp6,
    botPermissions: memo,
    remix: tmp7,
    destination: tmp37,
    saving,
    save(arg0) {
      return obj(...arguments);
    }
  };
  tmp35 = null;
  if (stateFromStores3) {
    let obj5 = { isPrivate: tmp14, setPrivate: tmp15, shared: tmp36 };
    tmp36 = null != tmp27;
    if (!tmp36) {
      tmp36 = length > 1;
    }
    tmp35 = obj5;
  }
  if (tmp30) {
    tmp30 = !stateFromStores3;
  }
  if ("user" === id.install_scope) {
    let tmp38 = null;
    if (null != stateFromStores5) {
      let obj6 = { type: "account", user: stateFromStores5 };
      tmp38 = obj6;
    }
    tmp37 = tmp38;
  } else {
    tmp37 = null;
    if (null != stateFromStores4) {
      let obj7 = { type: "server", guild: stateFromStores4 };
      tmp37 = obj7;
    }
  }
  return obj4;
};
export function conjurePublishReviewRequest(arg0) {
  let appChannelsPrivate;
  let obj3;
  let placement;
  ({ appChannelsPrivate, placement } = arg0);
  let isPrivate;
  if (appChannelsPrivate != null) {
    isPrivate = appChannelsPrivate.isPrivate;
  }
  let wire;
  const obj = { appChannelsPrivate: true === isPrivate };
  if (placement != null) {
    wire = placement.wire;
  }
  if (null != wire) {
    obj3 = { viewMounts: placement.wire };
    const obj2 = { viewMounts: placement.wire };
  } else {
    obj3 = {};
  }
  const merged = Object.assign(obj3);
  return obj;
}
