// Module ID: 19709
// Function ID: 19710
// Name: useConjurePublishReview
// Dependencies: [5, 32, 19, 5305, 5262, 5330, 1392, 5552, 11159, 8006, 1071, 11081, 11152, 19710, 19711, 504, 11150, 11153, 7993, 8041, 13071, 19704, 11161, 9402, 7990, 8034, 2]
// Exports: conjurePublishReviewRequest, default

// Module 19709 (useConjurePublishReview)
import ConjureProjectStore2 from "ConjureProjectStore" /* 5552 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7993 */;
import conjureAppInServer from "conjureAppInServer" /* 8041 */;
import ChannelPermissionsUtils from "ChannelPermissionsUtils" /* 9402 */;
import useConjureAppIdentityDraftDefault from "useConjureAppIdentityDraft" /* 11081 */;
import conjurePublishReview from "conjurePublishReview" /* 13071 */;
import useConjurePreviewDevicePermissionsDefault from "useConjurePreviewDevicePermissions" /* 19710 */;
import useConjurePublishRemixDefault from "useConjurePublishRemix" /* 19711 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import GuildRoleStore from "GuildRoleStore" /* 5305 */;
import GuildStore from "GuildStore" /* 5262 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import UserStore from "UserStore" /* 1392 */;
import ConjurePendingViewPlacementStore from "ConjurePendingViewPlacementStore" /* 11159 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8006 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ConjureProjectStore = ConjureProjectStore2;
let _require, c5, c6, closure_1, closure_2, closure_3, constants, dependencyMap, importDefault, user;

let closure_14;
let closure_15;
let tmp;
const useConjureViewPlacementDefault = tmp(19704);
let _slicedToArray = _slicedToArray_mod;
let isProjectOwner = ConjureProjectStore2.isProjectOwner;
({ ChannelTypes: closure_14, Permissions: closure_15 } = Constants);
let result = size.fileFinishedImporting("modules/conjure/publish/useConjurePublishReview.tsx");

export default function useConjurePublishReview(id, arg1) {
  let _undefined;
  let appChannels;
  let c10;
  let c11;
  let canCreatePrivate;
  let canNameAppChannels;
  let closure_4;
  let closure_7;
  let currentUser;
  let first1;
  let length;
  let saving;
  let setScreenshotCover;
  let str;
  let tmp10;
  let tmp17;
  let tmp18;
  let tmp49;
  let tmp50;
  let tmp51;
  _require = id;
  importDefault = arg1;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let flag = obj.placesViewsAsFirstPublish;
  if (flag === undefined) {
    flag = false;
  }
  dependencyMap = undefined;
  saving = undefined;
  closure_7 = undefined;
  first1 = undefined;
  currentUser = undefined;
  c10 = undefined;
  isProjectOwner = undefined;
  let trimmed;
  let c14;
  constants = undefined;
  let ref;
  setScreenshotCover = undefined;
  let closure_19;
  let result1;
  let stateFromStores2;
  let result2;
  let closure_23;
  let closure_24;
  obj = function _save() {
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
          return { value: "JSON", done: null };
        }
      } else {
        let c4;
        try {
          let loaded;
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
              loaded = undefined;
              c5 = 1;
              c6 = 1;
              return { value: "formatToPlainString", done: true };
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
                const tmp102 = closure_130_6;
                if (!tmp102) {
                  closure_2 = null == closure_130_14;
                  closure_130_7(true);
                  c4 = 1;
                  let tmp39 = closure_130_12;
                  if (tmp39) {
                    const changed = closure_2 && closure_130_13 !== closure_130_0.name || closure_130_2.changed;
                    tmp39 = changed;
                  }
                  if (tmp39) {
                    let obj8;
                    const obj6 = {};
                    const updateProjectSettings = closure_0(closure_2[24]).updateProjectSettings;
                    const id = closure_130_0.id;
                    const tmp75 = closure_0(closure_2[24]);
                    const merged = Object.assign(closure_130_2.changes);
                    const tmp80 = closure_2;
                    if (tmp80) {
                      const obj7 = { name: closure_130_13 };
                      obj8 = obj7;
                    } else {
                      obj8 = {};
                    }
                    const merged1 = Object.assign(obj8);
                    c5 = 3;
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
              closure_130_7(false);
              throw closure_3;
            } else {
              if (3 === c5) {
                if (arg0 === 1) {
                  c6 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c4 = 0;
                  closure_130_7(false);
                  c6 = 3;
                  const obj10 = { value, done: true };
                  return obj10;
                }
              } else if (4 === c5) {
                c4 = 1;
              } else {
                if (5 === c5) {
                  if (arg0 === 1) {
                    c6 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c4 = 0;
                    closure_130_7(false);
                    c6 = 3;
                    const obj11 = { value, done: true };
                    return obj11;
                  } else if (value) {
                    const tmp11 = c0 && null != closure_130_21;
                    if (tmp11) {
                      c5 = 7;
                      c6 = 1;
                      const obj12 = { value: obj3.approveConjureBotPermissions(closure_130_0.id, closure_130_21), done: false };
                      obj3 = closure_0(closure_2[24]);
                      return obj12;
                    }
                  } else {
                    const _Error = Error;
                    const self = this;
                    const self2 = this;
                    const error = new Error("Saving who can make a copy failed");
                    throw error;
                  }
                } else if (6 === c5) {
                  if (arg0 === 1) {
                    c6 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c4 = 0;
                    closure_130_7(false);
                    c6 = 3;
                    const obj13 = { value, done: true };
                    return obj13;
                  } else {
                    c4 = 1;
                  }
                } else if (arg0 === 1) {
                  c6 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c4 = 0;
                  closure_130_7(false);
                  c6 = 3;
                  obj = { value, done: true };
                  return obj;
                }
                c4 = 0;
                closure_130_7(false);
                c6 = 3;
                return { value: true, done: true };
              }
              c5 = 5;
              c6 = 1;
              const obj14 = { value: closure_130_4.save(), done: false };
              return obj14;
            }
            loaded = c0 && !closure_130_3 && closure_130_2.loaded && !closure_130_8 && closure_130_10 && null == closure_130_2.coverURL;
            if (loaded) {
              let coverCleared;
              if (closure_130_5 != null) {
                coverCleared = closure_130_5.coverCleared;
              }
              loaded = true !== coverCleared;
            }
            const tmp59 = closure_130_12;
            if (tmp59) {
              if (closure_130_2.coverClearedByUser) {
                if (null !== closure_130_2.changes.cover_image) {
                  c4 = 2;
                  c5 = 6;
                  c6 = 1;
                  const obj15 = { value: closure_1(closure_2[25])(closure_130_0.id, true), done: false };
                  return obj15;
                }
              }
            }
          }
        } catch (tmp87) {
          closure_3 = tmp87;
          if (0 === c4) {
            c6 = 3;
            throw tmp87;
          } else if (1 === tmp89) {
            c5 = 2;
          } else {
            c5 = 4;
          }
        }
      }
    });
    return obj(...arguments);
  };
  const tmp2 = dependencyMap;
  let tmp = importDefault;
  let tmp3 = useConjureAppIdentityDraftDefault(id.id);
  dependencyMap = tmp3;
  let tmp4 = _require;
  let obj2 = require("useConjureManagedCopy");
  const isConjureManagedCopy = obj2.useIsConjureManagedCopy(id.id);
  const tmp6 = useConjurePreviewDevicePermissionsDefault(id.id);
  const tmp7 = useConjurePublishRemixDefault(id.id);
  _slicedToArray = tmp7;
  let obj3 = require("get initialized");
  let items = [trimmed];
  const items1 = [id.id];
  const stateFromStores = obj3.useStateFromStores(items, () => ConjurePublishStatusStore.getPublishStatus(user.id), items1);
  let obj4 = stateFromStores;
  [str, tmp10] = stateFromStores.useState(id.name);
  [saving, closure_7] = stateFromStores.useState(false);
  [first1, currentUser] = stateFromStores.useState(false);
  [c10, c11] = _slicedToArray(stateFromStores.useState(false), 2);
  const tmp15 = _slicedToArray(stateFromStores.useState(false), 2);
  [tmp17, tmp18] = _slicedToArray(stateFromStores.useState(false), 2);
  const tmp16 = _slicedToArray(stateFromStores.useState(false), 2);
  const tmp19 = isProjectOwner(id);
  let closure_12 = tmp19;
  trimmed = str.trim();
  let result = null;
  if (tmp19) {
    const tmp4Result = tmp4(11150);
    result = tmp4Result.conjureProjectNameError(trimmed);
  }
  c14 = result;
  constants = tmp22;
  const items2 = [c10];
  const items3 = [id.id];
  const tmp4Result10 = tmp4(504);
  const stateFromStores1 = tmp4Result10.useStateFromStores(items2, () => ConjureProjectStore.getIntegrationStatus(user.id), items3);
  obj4.useRef(null);
  ref = obj4.useRef(tmp3.coverTouched);
  ({ coverTouched: tmp24.current, setScreenshotCover } = tmp3);
  let preview_cover_image;
  if (stateFromStores1 != null) {
    preview_cover_image = stateFromStores1.preview_cover_image;
  }
  let tmp26 = null != preview_cover_image;
  if (!tmp26) {
    let preview_cover_image1;
    if (stateFromStores1 != null) {
      preview_cover_image1 = stateFromStores1.preview_cover_image;
    }
    let tmp28 = undefined === preview_cover_image1;
    if (tmp28) {
      let cover_image;
      if (stateFromStores1 != null) {
        cover_image = stateFromStores1.cover_image;
      }
      tmp28 = null != cover_image;
    }
    tmp26 = tmp28;
  }
  let tmp31 = tmp19 && !isConjureManagedCopy && (tmp3.loaded || null != stateFromStores1);
  const tmp30 = tmp3.loaded || null != stateFromStores1;
  if (tmp31) {
    let coverCleared;
    if (stateFromStores != null) {
      coverCleared = stateFromStores.coverCleared;
    }
    const flag2 = true;
    tmp31 = true !== coverCleared;
  }
  if (tmp31) {
    tmp31 = null == tmp3.coverURL;
  }
  if (tmp31) {
    tmp31 = !tmp26;
  }
  if (tmp31) {
    tmp31 = !tmp3.coverTouched;
  }
  closure_19 = tmp31;
  const items4 = [id.id, setScreenshotCover, tmp31];
  const effect = obj4.useEffect(() => {
    let closure_0;
    function loadAutoCover() {
      return obj(...arguments);
    }
    obj = function _loadAutoCover() {
      obj = _asyncToGenerator(async (arg0, value) => {
        if (c5 === 2) {
          c5 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "JSON", done: null };
          }
        } else {
          let c3;
          try {
            let id;
            c5 = 2;
            if (0 === c4) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c5 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                closure_1 = tmp;
                id = undefined;
                c3 = 2;
                c4 = 3;
                c5 = 1;
                const obj4 = { value: closure_2_1(closure_2_2[17])(id.id, { skipClientCapture: true }), done: false };
                return obj4;
              }
            } else if (1 === c4) {
              c3 = 0;
              const tmp33 = closure_2;
              if (!closure_129_0.cancelled) {
                closure_1_9(false);
              }
              throw tmp33;
            } else {
              if (2 === c4) {
                c3 = 1;
              } else if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                if (!closure_129_0.cancelled) {
                  closure_1_9(false);
                }
                c5 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                id = value;
                if (closure_129_0.cancelled) {
                  c3 = 0;
                  if (!closure_129_0.cancelled) {
                    closure_1_9(false);
                  }
                  c5 = 3;
                  return { value: "JSON", done: null };
                } else {
                  if (null == id) {
                    closure_1_11(true);
                  } else if (!ref.current) {
                    closure_1_18(id);
                  }
                  c3 = 1;
                }
              }
              c3 = 0;
              if (!closure_129_0.cancelled) {
                closure_1_9(false);
              }
              c5 = 3;
              return { value: "JSON", done: null };
            }
          } catch (tmp42) {
            closure_2 = tmp42;
            if (0 === c3) {
              c5 = 3;
              throw tmp42;
            } else if (1 === tmp44) {
              c4 = 1;
            } else {
              c4 = 2;
            }
          }
        }
      });
      return obj(...arguments);
    };
    const tmp = closure_19;
    if (tmp) {
      if (ref.current !== user.id) {
        tmp2.current = user.id;
        user = { cancelled: false };
        const tmp3 = currentUser;
        const tmp4 = currentUser(true);
        _undefined(false);
        loadAutoCover();
        return () => {
          closure_0.cancelled = true;
          currentUser(false);
        };
      }
    }
  }, items4);
  const tmp4Result11 = tmp4(7993);
  result1 = tmp4Result11.conjurePendingBotPermissions(stateFromStores1);
  const items5 = [closure_7, saving, first1];
  const items6 = [tmp22, arg1, result1, id];
  const tmp4Result12 = tmp4(504);
  stateFromStores2 = tmp4Result12.useStateFromStores(items5, () => {
    let guild = null;
    if (constants) {
      guild = null;
      if (null != closure_1) {
        guild = GuildStore.getGuild(tmp2);
      }
    }
    let result = null;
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
  }, items6);
  const items7 = [stateFromStores2];
  const memo = obj4.useMemo(() => {
    let items;
    if (null == stateFromStores2) {
      items = [];
    } else {
      obj = conjureBotPermissions;
      items = obj.conjureBotPermissionNames(tmp);
    }
    return items;
  }, items7);
  const tmp4Result13 = tmp4(13071);
  result2 = tmp4Result13.conjurePublishReviewReason(id, stateFromStores, stateFromStores2);
  const items8 = [closure_12];
  const items9 = [id.id];
  const tmp4Result14 = tmp4(504);
  const stateFromStores3 = tmp4Result14.useStateFromStores(items8, () => ConjurePendingViewPlacementStore.getPending(user.id), items9);
  let obj5 = { asFirstPublish: flag };
  const tmp41 = useConjureViewPlacementDefault(id, stateFromStores, stateFromStores3, obj5);
  const tmp42 = null != tmp41;
  closure_23 = tmp42;
  const items10 = [id, stateFromStores, result2, tmp42];
  const memo1 = obj4.useMemo(() => {
    obj = conjurePublishReview;
    const result = obj.conjurePublishIncludes(user, stateFromStores, result2);
    result1 = result;
    if (closure_23) {
      const tmpResult = conjurePublishReview;
      result1 = tmpResult.conjureIncludesBesideViews(result);
    }
    return result1;
  }, items10);
  const tmp36 = first1;
  if (stateFromStores != null) {
    const views = stateFromStores.views;
    if (views != null) {
      appChannels = views.mounts.appChannels;
    }
  }
  if (null == tmp41) {
    length = memo1.filter((creates) => creates.creates).length;
  } else {
    const conjureViewPlacementCreatedChannels = tmp4(11161).conjureViewPlacementCreatedChannels;
    const draft = tmp41.draft;
    tmp4(11161);
    if (appChannels == null) {
      appChannels = [];
    }
    length = conjureViewPlacementCreatedChannels(draft, appChannels);
  }
  let tmp44 = length > 0 && "guild" === id.install_scope && id.guild_id === arg1;
  let tmp45 = null;
  if (tmp19) {
    tmp45 = null;
    if (tmp44) {
      tmp45 = arg1;
    }
  }
  closure_24 = tmp45;
  const items11 = [tmp35, tmp36];
  const items12 = [tmp45];
  const tmp4Result16 = tmp4(504);
  const stateFromStoresObject = tmp4Result16.useStateFromStoresObject(items11, () => {
    let guild = null;
    if (null != closure_24) {
      guild = GuildStore.getGuild(tmp);
    }
    let canResult = null != guild && PermissionStore.can(constants.MANAGE_CHANNELS, guild);
    obj = { canNameAppChannels: canResult, canCreatePrivate: canResult };
    if (canResult) {
      const canCreatePrivateChannel = ChannelPermissionsUtils.canCreatePrivateChannel;
      const GUILD_APP = _undefined.GUILD_APP;
      ChannelPermissionsUtils;
      const canResult1 = PermissionStore.can(constants.VIEW_CHANNEL, guild);
      canResult = canCreatePrivateChannel(GUILD_APP, canResult1, PermissionStore.can(constants.CONNECT, guild));
    }
    return obj;
  }, items12);
  ({ canCreatePrivate, canNameAppChannels } = stateFromStoresObject);
  const items13 = [tmp35];
  const items14 = [arg1];
  const tmp4Result17 = tmp4(504);
  const stateFromStores4 = tmp4Result17.useStateFromStores(items13, () => {
    let guild = null;
    if (null != closure_1) {
      guild = GuildStore.getGuild(tmp);
    }
    return guild;
  }, items14);
  const items15 = [currentUser];
  const tmp4Result18 = tmp4(504);
  const stateFromStores5 = tmp4Result18.useStateFromStores(items15, () => currentUser.getCurrentUser());
  let obj6 = {
    projectId: id.id,
    reason: result2,
    placesViewsAsFirstPublish: flag,
    personal: "user" === id.install_scope,
    editable: tmp19,
    managedCopy: isConjureManagedCopy,
    identity: tmp3,
    autoCoverLoading: first1,
    name: str,
    setName: tmp10,
    nameError: result,
    includes: memo1,
    placement: tmp41,
    appChannelsPrivate: tmp49,
    placedChannelsPrivate: tmp50,
    canNameAppChannels,
    appChannelsPrivateDenied: tmp44,
    devicePermissions: tmp6,
    botPermissions: memo,
    remix: tmp7,
    destination: tmp51,
    saving,
    save(arg0) {
      return obj(...arguments);
    }
  };
  tmp49 = null;
  if (canCreatePrivate) {
    tmp49 = null;
    if (null == tmp41) {
      let obj7 = { isPrivate: tmp17, setPrivate: tmp18, shared: length > 1 };
      tmp49 = obj7;
    }
  }
  tmp50 = null;
  if (canCreatePrivate) {
    tmp50 = null;
    if (null != tmp41) {
      tmp50 = null;
      if (tmp41.createdAppChannels.length > 0) {
        let obj8 = { channels: null, setPrivate: null };
        ({ createdAppChannels: obj17.channels, setAppChannelPrivate: obj17.setPrivate } = tmp41);
        tmp50 = obj8;
      }
    }
  }
  if (tmp44) {
    tmp44 = !canCreatePrivate;
  }
  if ("user" === id.install_scope) {
    let tmp52 = null;
    if (null != stateFromStores5) {
      let obj9 = { type: "account", user: stateFromStores5 };
      tmp52 = obj9;
    }
    tmp51 = tmp52;
  } else {
    tmp51 = null;
    if (null != stateFromStores4) {
      let obj10 = { type: "server", guild: stateFromStores4 };
      tmp51 = obj10;
    }
  }
  return obj6;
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
