// Module ID: 19665
// Function ID: 19666
// Name: conjurePublishChanges
// Dependencies: [5, 19, 2174, 5250, 5305, 5262, 5330, 5340, 1392, 5552, 11157, 8005, 1071, 5553, 13060, 1114, 4499, 11158, 11159, 7992, 11059, 7989, 8040, 6023, 504, 12, 8007, 2]
// Exports: conjurePublishChangesListed, conjurePublishIdentityKnown, readConjureRemovedAppChannels, useConjurePublishChanges

// Module 19665 (conjurePublishChanges)
import Constants from "Constants" /* 1071 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import conjureAppInServer from "conjureAppInServer" /* 8040 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 11059 */;
import conjurePendingViewPlacement from "conjurePendingViewPlacement" /* 11158 */;
import conjureViewPlacement from "conjureViewPlacement" /* 11159 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import GuildRoleStore from "GuildRoleStore" /* 5305 */;
import GuildStore from "GuildStore" /* 5262 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import RelationshipStore from "RelationshipStore" /* 5340 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureProjectStore_mod from "ConjureProjectStore" /* 5552 */;
import ConjurePendingViewPlacementStore from "ConjurePendingViewPlacementStore" /* 11157 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8005 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c1, c2, c5, c6, channel, closure_11, dependencyMap, id, importDefault;

function placementMove(project, status, pendingPlacement) {
  let views;
  if (status != null) {
    views = status.views;
  }
  obj = conjurePendingViewPlacement;
  const conjureEffectivePendingPlacement = obj.resolveConjureEffectivePendingPlacement(views, pendingPlacement, { personal: tmp2 });
  let tmp6 = null;
  if (null != views) {
    tmp6 = null;
    if (null != conjureEffectivePendingPlacement) {
      tmp6 = null;
      const obj2 = { personal: "user" === project.install_scope };
      const tmp3Result = conjurePendingViewPlacement;
      if (tmp3Result.conjurePendingViewPlacementDiffers(views, conjureEffectivePendingPlacement, obj2)) {
        let obj4;
        if (conjureEffectivePendingPlacement.activity !== views.mounts.activity) {
          obj4 = { activity: conjureEffectivePendingPlacement.activity };
          const obj3 = { activity: conjureEffectivePendingPlacement.activity };
        } else {
          obj4 = {};
        }
        const obj5 = {};
        const merged = Object.assign(obj4);
        if ("user" !== project.install_scope) {
          let obj6;
          if (conjureEffectivePendingPlacement.voiceChannel !== views.mounts.voiceChannel) {
            obj6 = { voiceChannel: conjureEffectivePendingPlacement.voiceChannel };
          }
          const merged1 = Object.assign(obj6);
          tmp6 = obj5;
        }
        obj6 = {};
      }
    }
  }
  return tmp6;
}
function conjurePublishChanges(pendingPlacement) {
  let detail;
  let intl2;
  let intl8;
  let intl9;
  let items1;
  let items3;
  let items4;
  let items9;
  let liveApplication;
  let liveApplication2;
  let liveCoverImage;
  let mapped;
  let pendingBotPermissions;
  let previewApplication;
  let previewApplication2;
  let previewCoverImage;
  let project;
  let project2;
  let project3;
  let removedBotPermissions;
  let status;
  let stringResult1;
  let stringResult3;
  ({ project, status } = pendingPlacement);
  ({ pendingBotPermissions, removedBotPermissions } = pendingPlacement);
  let tmp2 = placementMove(project, status, pendingPlacement.pendingPlacement);
  let newAppChannels;
  if (status != null) {
    newAppChannels = status.newAppChannels;
  }
  if (newAppChannels == null) {
    newAppChannels = [];
  }
  const tmp3 = status;
  const tmp4 = mapped;
  let intl = status(mapped[15]).intl;
  const tmp5 = importDefault;
  importDefault = intl.string(require("module_4499").xI4N6Q);
  mapped = newAppChannels.map((label) => {
    obj = { key: "added:channel:" + label, group: "added", icon: "app_channel", label, detail };
    return obj;
  });
  obj = status(mapped[14]);
  const conjureAddedSurfacesResult = obj.conjureAddedSurfaces(project);
  let views1;
  if (status != null) {
    views1 = status.views;
  }
  let found = conjureAddedSurfacesResult;
  if (null != views1) {
    found = conjureAddedSurfacesResult.filter((item) => !set.has(item));
  }
  const added = "added";
  if (found.includes(tmp3(tmp4[13]).ConjureSupportedSurface.APP_CHANNEL)) {
    let _HermesInternal = HermesInternal;
    let str = ":surface:";
    let str2 = "";
    const obj2 = { key: "" + "added" + ":surface:" + tmp3(tmp4[13]).ConjureSupportedSurface.APP_CHANNEL, group: "added", icon: "app_channel", label: intl2.string(tmp5(tmp4[16]).xI4N6Q), detail: null };
    intl2 = tmp3(tmp4[15]).intl;
    let items = [obj2];
    items1 = items;
  } else {
    items1 = [];
  }
  let items2 = [...items1];
  let prop = tmp3(tmp4[14]).CONJURE_REVIEW_COMPONENTS;
  const found1 = prop.filter((item) => {
    let tmp;
    [tmp] = item;
    return items1.includes(tmp);
  });
  let arraySpreadResult = HermesBuiltin.arraySpread(items2, found1.map((item) => {
    let intl;
    let tmp;
    let tmp2;
    [tmp, tmp2] = item;
    obj = { key: "" + str2 + ":surface:" + tmp, group: str2, icon: tmp, label: intl.string(tmp2), detail: null };
    intl = status(mapped[15]).intl;
    return obj;
  }), tmp9);
  const found2 = items2.filter((icon) => 0 === mapped.length || "app_channel" !== icon.icon);
  const intl3 = tmp3(tmp4[15]).intl;
  const detail2 = intl3.string(tmp5(tmp4[16]).wf2TdZ);
  if (null == pendingBotPermissions) {
    items3 = [];
  } else {
    const tmp3Result = tmp3(tmp4[19]);
    items3 = tmp3Result.conjureBotPermissionNames(pendingBotPermissions);
  }
  const mapped1 = items3.map((label) => {
    obj = { key: "modified:permission:" + label, group: "modified", icon: "permission", label, detail: detail2 };
    return obj;
  });
  const intl4 = tmp3(tmp4[15]).intl;
  const detail3 = intl4.string(tmp5(tmp4[16]).TRWWIX);
  let result = null;
  if (null != removedBotPermissions) {
    const tmp3Result7 = tmp3(tmp4[19]);
    result = tmp3Result7.conjureBotPermissionsWithout(removedBotPermissions, pendingBotPermissions);
  }
  if (null == result) {
    items4 = [];
  } else {
    const tmp3Result8 = tmp3(tmp4[19]);
    items4 = tmp3Result8.conjureBotPermissionNames(result);
  }
  const mapped2 = items4.map((label) => {
    obj = { key: "modified:permission-removed:" + label, group: "modified", icon: "permission", label, detail: detail3 };
    return obj;
  });
  ({ liveCoverImage, previewCoverImage, liveApplication, previewApplication, project: project2 } = pendingPlacement);
  const tmp3Result9 = tmp3(tmp4[13]);
  if (tmp3Result9.usesPreviewApp(project2)) {
    let items5;
    const intl5 = tmp3(tmp4[15]).intl;
    const stringResult = intl5.string(tmp5(tmp4[16]).cNoEi9);
    if (undefined !== liveCoverImage) {
      if (undefined !== previewCoverImage) {
        if (liveCoverImage === previewCoverImage) {
          items5 = [];
        } else if (null == previewCoverImage) {
          const items6 = [{ key: "removed:cover", group: "removed", icon: "cover", label: stringResult, detail: null }];
          items5 = items6;
          const obj3 = { key: "removed:cover", group: "removed", icon: "cover", label: stringResult, detail: null };
        } else {
          const _HermesInternal2 = HermesInternal;
          items5 = [{ key: "modified:" + "cover", group: "modified", icon: "cover", label: stringResult, detail: null }];
          const obj4 = { key: "modified:" + "cover", group: "modified", icon: "cover", label: stringResult, detail: null };
        }
      }
      items9 = items5;
    }
    if (null != liveApplication) {
      let items8;
      if (null != previewApplication) {
        let coverImage = previewApplication.coverImage;
        if (coverImage == null) {
          coverImage = null;
        }
        let coverImage1 = liveApplication.coverImage;
        if (coverImage1 == null) {
          coverImage1 = null;
        }
        if (coverImage !== coverImage1) {
          const _HermesInternal3 = HermesInternal;
          const items7 = [{ key: "modified:" + "cover", group: "modified", icon: "cover", label: stringResult, detail: null }];
          items8 = items7;
          const obj5 = { key: "modified:" + "cover", group: "modified", icon: "cover", label: stringResult, detail: null };
        } else {
          items8 = [];
        }
      }
      items5 = items8;
    }
    items8 = [];
  } else {
    items9 = [];
  }
  const items10 = [...found2];
  ({ project: project3, liveApplication: liveApplication2, previewApplication: previewApplication2 } = pendingPlacement);
  if (null != liveApplication2) {
    if (null != previewApplication2) {
      let items27;
      const tmp3Result10 = tmp3(tmp4[13]);
      if (tmp3Result10.usesPreviewApp(project3)) {
        const items11 = [];
        if (liveApplication2.name !== project3.name) {
          const push = items11.push;
          const intl6 = tmp3(tmp4[15]).intl;
          const _HermesInternal4 = HermesInternal;
          const obj6 = { key: "modified:" + "name", group: "modified", icon: "name", label: stringResult1, detail: null };
          stringResult1 = intl6.string(tmp5(tmp4[16]).knevPu);
          let arr = push(obj6);
        }
        let icon = previewApplication2.icon;
        if (icon == null) {
          icon = null;
        }
        let icon1 = liveApplication2.icon;
        if (icon1 == null) {
          icon1 = null;
        }
        if (icon !== icon1) {
          let obj8;
          const intl10 = tmp3(tmp4[15]).intl;
          const stringResult2 = intl10.string(tmp5(tmp4[16]).H14A8i);
          const push3 = items11.push;
          if (null == previewApplication2.icon) {
            obj8 = { key: "removed:icon", group: "removed", icon: "icon", label: stringResult2, detail: null };
            const obj7 = { key: "removed:icon", group: "removed", icon: "icon", label: stringResult2, detail: null };
          } else {
            obj8 = { key: "modified:" + "icon", group: "modified", icon: "icon", label: stringResult2, detail: null };
            const _HermesInternal5 = HermesInternal;
          }
          push3(obj8);
        }
        let str11 = previewApplication2.description;
        const _Array = Array;
        if (str11 == null) {
          str11 = "";
        }
        const fromResult = from(str11.trim());
        const substr = fromResult.slice(0, tmp3(tmp4[13]).MAX_APP_DESCRIPTION_LENGTH);
        let str14 = liveApplication2.description;
        const str13 = substr.join("");
        const trimmed = str13.trim();
        if (str14 == null) {
          str14 = "";
        }
        items27 = items11;
        if (trimmed !== str14) {
          const push2 = items11.push;
          const intl7 = tmp3(tmp4[15]).intl;
          const _HermesInternal6 = HermesInternal;
          const obj9 = { key: "modified:" + "description", group: "modified", icon: "description", label: stringResult3, detail: null };
          stringResult3 = intl7.string(tmp5(tmp4[16]).ynaGa1);
          push2(obj9);
          items27 = items11;
        }
      }
      const arraySpreadResult16 = HermesBuiltin.arraySpread(items10, items27, tmp20);
      let mounts;
      const arraySpreadResult17 = HermesBuiltin.arraySpread(items10, mapped2, HermesBuiltin.arraySpread(items10, mapped1, HermesBuiltin.arraySpread(items10, items9.filter((group) => "modified" === group.group), arraySpreadResult16)));
      if (status != null) {
        let views = status.views;
        if (views != null) {
          mounts = views.mounts;
        }
      }
      if (null != mounts) {
        let flatMapResult;
        let items15;
        if (null != tmp2) {
          const items12 = [tmp3(tmp4[13]).ConjureSupportedSurface.ACTIVITY, mounts.activity, tmp2.activity];
          const items13 = [items12, ];
          const items14 = [tmp3(tmp4[13]).ConjureSupportedSurface.VOICE_CHANNEL, mounts.voiceChannel, tmp2.voiceChannel];
          items13[1] = items14;
          flatMapResult = items13.flatMap((item) => {
            let intl;
            let items;
            let tmp2;
            let tmp3;
            let tmp4;
            [tmp2, tmp3, tmp4] = item;
            if (undefined === tmp4) {
              items = [];
            } else {
              let items3;
              const items1 = [tmp2];
              let str2 = "added";
              if (null != tmp3) {
                let str = "modified";
                if (null == tmp4) {
                  str = "removed";
                }
                str2 = str;
              }
              if (items1.includes(items1(mapped[13]).ConjureSupportedSurface.APP_CHANNEL)) {
                obj = { key: "" + str2 + ":surface:" + items1(mapped[13]).ConjureSupportedSurface.APP_CHANNEL, group: str2, icon: "app_channel", label: intl.string(str2(mapped[16]).xI4N6Q), detail: null };
                const _HermesInternal = HermesInternal;
                intl = tmp5(tmp6[15]).intl;
                const items2 = [obj];
                items3 = items2;
              } else {
                items3 = [];
              }
              items = [];
              const arraySpreadResult = HermesBuiltin.arraySpread(items, items3, 0);
              const prop = tmp5(tmp6[14]).CONJURE_REVIEW_COMPONENTS;
              const found = prop.filter((item) => {
                let tmp;
                [tmp] = item;
                return items1.includes(tmp);
              });
              HermesBuiltin.arraySpread(items, found.map((item) => {
                let intl;
                let tmp;
                let tmp2;
                [tmp, tmp2] = item;
                obj = { key: "" + str2 + ":surface:" + tmp, group: str2, icon: tmp, label: intl.string(tmp2), detail: null };
                intl = status(mapped[15]).intl;
                return obj;
              }), arraySpreadResult);
            }
            return items;
          });
        }
        const removedAppChannels = pendingPlacement.removedAppChannels;
        let views3;
        const arraySpreadResult18 = HermesBuiltin.arraySpread(items10, flatMapResult, arraySpreadResult17);
        const conjureViewPlacementForMissingViews = tmp3(tmp4[18]).conjureViewPlacementForMissingViews;
        tmp3(tmp4[18]);
        if (status != null) {
          views3 = status.views;
        }
        const result1 = conjureViewPlacementForMissingViews(views3);
        let dropped;
        if (result1 != null) {
          dropped = result1.dropped;
        }
        if (null == dropped) {
          items15 = [];
        } else {
          if (null != dropped.activity) {
            let items23;
            let activity;
            if (tmp2 != null) {
              activity = tmp2.activity;
            }
            if (undefined === activity) {
              const items16 = [tmp3(tmp4[13]).ConjureSupportedSurface.ACTIVITY];
              items23 = items16;
            }
            const items17 = [];
            const arraySpreadResult19 = HermesBuiltin.arraySpread(items17, items23, 0);
            if (null != dropped.voiceChannel) {
              let items22;
              let items20;
              let voiceChannel;
              if (tmp2 != null) {
                voiceChannel = tmp2.voiceChannel;
              }
              if (undefined === voiceChannel) {
                const items18 = [tmp3(tmp4[13]).ConjureSupportedSurface.VOICE_CHANNEL];
                items22 = items18;
              }
              HermesBuiltin.arraySpread(items17, items22, arraySpreadResult19);
              const appChannels = dropped.appChannels;
              items15 = [];
              let removed = "removed";
              const arraySpreadResult21 = HermesBuiltin.arraySpread(items15, appChannels.map((id) => {
                let formatToPlainString;
                let kHmH4q;
                let name1;
                let tmp2;
                if (removedAppChannels != null) {
                  tmp2 = tmp[id.id];
                }
                const name = id.name;
                obj = { key: "removed:channel:" + id.id, group: "removed", icon: "app_channel", label: formatToPlainString(kHmH4q, { channel: name1 }), detail: null };
                const intl = status(mapped[15]).intl;
                let deletable;
                formatToPlainString = intl.formatToPlainString;
                if (tmp2 != null) {
                  deletable = tmp2.deletable;
                }
                if (true === deletable) {
                  kHmH4q = detail(tmp3[16]).KinYZh;
                } else {
                  kHmH4q = detail(tmp3[16]).kHmH4q;
                }
                name1 = undefined;
                if (tmp2 != null) {
                  name1 = tmp2.name;
                }
                if (name1 == null) {
                  name1 = name;
                }
                return obj;
              }), 0);
              if (items17.includes(tmp3(tmp4[13]).ConjureSupportedSurface.APP_CHANNEL)) {
                const _HermesInternal7 = HermesInternal;
                const obj10 = { key: "" + "removed" + ":surface:" + tmp3(tmp4[13]).ConjureSupportedSurface.APP_CHANNEL, group: "removed", icon: "app_channel", label: intl8.string(tmp5(tmp4[16]).xI4N6Q), detail: null };
                intl8 = tmp3(tmp4[15]).intl;
                const items19 = [obj10];
                items20 = items19;
              } else {
                items20 = [];
              }
              const items21 = [];
              const arraySpreadResult22 = HermesBuiltin.arraySpread(items21, items20, 0);
              const prop1 = tmp3(tmp4[14]).CONJURE_REVIEW_COMPONENTS;
              const found3 = prop1.filter((item) => {
                let tmp;
                [tmp] = item;
                return items1.includes(tmp);
              });
              HermesBuiltin.arraySpread(items21, found3.map((item) => {
                let intl;
                let tmp;
                let tmp2;
                [tmp, tmp2] = item;
                obj = { key: "" + str2 + ":surface:" + tmp, group: str2, icon: tmp, label: intl.string(tmp2), detail: null };
                intl = status(mapped[15]).intl;
                return obj;
              }), arraySpreadResult22);
              HermesBuiltin.arraySpread(items15, items21, arraySpreadResult21);
            }
            items22 = [];
          }
          items23 = [];
        }
        const preview_supported_surfaces = project.preview_supported_surfaces;
        let publishState;
        const arraySpreadResult25 = HermesBuiltin.arraySpread(items10, items15, arraySpreadResult18);
        if (status != null) {
          publishState = status.publishState;
        }
        if ("live_outdated" === publishState) {
          if (null != preview_supported_surfaces) {
            let found4;
            let items25;
            const tmp3Result12 = tmp3(tmp4[13]);
            if (tmp3Result12.usesPreviewApp(project)) {
              let supported_surfaces = project.supported_surfaces;
              if (supported_surfaces == null) {
                supported_surfaces = [];
              }
              found4 = supported_surfaces.filter((item) => {
                let hasItem = set2.has(item);
                if (!hasItem) {
                  const hasItem1 = null == status.views && set3.has(item);
                  hasItem = hasItem1;
                }
                if (hasItem) {
                  hasItem = !preview_supported_surfaces.includes(item);
                }
                return hasItem;
              });
            }
            removed = "removed";
            if (found4.includes(tmp3(tmp4[13]).ConjureSupportedSurface.APP_CHANNEL)) {
              const _HermesInternal8 = HermesInternal;
              const obj11 = { key: "" + "removed" + ":surface:" + tmp3(tmp4[13]).ConjureSupportedSurface.APP_CHANNEL, group: "removed", icon: "app_channel", label: intl9.string(tmp5(tmp4[16]).xI4N6Q), detail: null };
              intl9 = tmp3(tmp4[15]).intl;
              const items24 = [obj11];
              items25 = items24;
            } else {
              items25 = [];
            }
            const items26 = [];
            const arraySpreadResult26 = HermesBuiltin.arraySpread(items26, items25, 0);
            const prop2 = tmp3(tmp4[14]).CONJURE_REVIEW_COMPONENTS;
            const found5 = prop2.filter((item) => {
              let tmp;
              [tmp] = item;
              return items1.includes(tmp);
            });
            HermesBuiltin.arraySpread(items26, found5.map((item) => {
              let intl;
              let tmp;
              let tmp2;
              [tmp, tmp2] = item;
              obj = { key: "" + str2 + ":surface:" + tmp, group: str2, icon: tmp, label: intl.string(tmp2), detail: null };
              intl = status(mapped[15]).intl;
              return obj;
            }), arraySpreadResult26);
            const arraySpreadResult28 = HermesBuiltin.arraySpread(items10, items26, arraySpreadResult25);
            let prop3;
            const arraySpreadResult29 = HermesBuiltin.arraySpread(items10, items9.filter((group) => "removed" === group.group), arraySpreadResult28);
            if (status != null) {
              const views2 = status.views;
              if (views2 != null) {
                prop3 = views2.viewsWithoutAppChannel;
              }
            }
            if (prop3 == null) {
              prop3 = [];
            }
            HermesBuiltin.arraySpread(items10, prop3.map((item) => {
              let name;
              let closure_0 = item;
              obj = { key: "cant-add-app-channel:" + item, group: "cant_add", icon: "app_channel", label: name, detail };
              name = undefined;
              if (status != null) {
                const views = status.views;
                if (views != null) {
                  const arr = views.views;
                  const found = arr.find((id) => id.id === closure_0);
                  if (found != null) {
                    name = found.name;
                  }
                }
              }
              if (name == null) {
                name = item;
              }
              return obj;
            }), arraySpreadResult29);
            return items10;
          }
        }
        found4 = [];
      }
      flatMapResult = [];
    }
  }
  items27 = [];
}
let obj = function _loadApplication() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj2;
    let closure_0 = arg0;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: null };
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
            let closure_2 = tmp;
            let closure_1 = tmp4;
            c4 = 2;
            c5 = 3;
            c6 = 1;
            const obj5 = { value: obj2.fetchConjureApplication(closure_0), done: false };
            obj2 = require("ConjureActionCreators");
            return obj5;
          }
        } else if (1 === c5) {
          c4 = 0;
          closure_130_21.delete(closure_0);
          throw closure_3;
        } else {
          if (2 === c5) {
            c4 = 1;
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            closure_130_21.delete(closure_0);
            c6 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c4 = 1;
          }
          c4 = 0;
          closure_130_21.delete(closure_0);
          c6 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp25) {
        closure_3 = tmp25;
        if (0 === c4) {
          c6 = 3;
          throw tmp25;
        } else if (1 === tmp27) {
          c5 = 1;
        } else {
          c5 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
function hydrateApplication(application_id) {
  function loadApplication() {
    return obj(...arguments);
  }
  if (null != application_id) {
    if (!ApplicationStore.isHydrated(application_id)) {
      obj = map;
      const value = map.get(application_id);
      if (null != value) {
        return value;
      } else {
        const tmp3 = loadApplication(application_id);
        const result = obj.set(application_id, tmp3);
        return tmp3;
      }
    }
  }
  return Promise.resolve();
}
function hydrateConjurePublishApplications() {
  return obj(...arguments);
}
obj = function _hydrateConjurePublishApplications() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    if (c1 === 2) {
      c1 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c1 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c1 = 3;
            throw value;
          } else if (arg0 === 2) {
            c1 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            project = project.getProject(closure_0);
            let usesPreviewAppResult = null != project;
            if (usesPreviewAppResult) {
              const obj2 = require("ConjureProjectTypes");
              usesPreviewAppResult = obj2.usesPreviewApp(project);
            }
            if (usesPreviewAppResult) {
              const items = [hydrateApplication(project.application_id), hydrateApplication(project.preview_application_id)];
              c2 = 1;
              c1 = 1;
              const obj5 = { value: all(items), done: false };
              return obj5;
            }
          }
        } else if (arg0 === 1) {
          c1 = 3;
          throw value;
        } else if (arg0 === 2) {
          c1 = 3;
          obj = { value, done: true };
          return obj;
        }
        c1 = 3;
        return { value: "JSON", done: null };
      } catch (tmp9) {
        c1 = 3;
        throw tmp9;
      }
    }
  });
  return obj(...arguments);
};
function readConjurePublishChangesInput(c0) {
  let cover_image;
  let preview_cover_image;
  let result;
  let tmp15;
  let tmp3;
  let tmp5;
  let project = null;
  if (null != c0) {
    project = ConjureProjectStore.getProject(c0);
  }
  if (null == project) {
    return null;
  } else {
    const integrationStatus = ConjureProjectStore.getIntegrationStatus(project.id);
    const application_id = project.application_id;
    const obj3 = { project, status: ConjurePublishStatusStore.getPublishStatus(project.id), liveApplication: tmp3, previewApplication: tmp5, pendingBotPermissions: result, liveCoverImage: cover_image, previewCoverImage: preview_cover_image, removedBotPermissions: tmp15 };
    tmp3 = null;
    if (null != application_id) {
      tmp3 = null;
      obj = ApplicationStore;
      if (ApplicationStore.isHydrated(application_id)) {
        let application = obj.getApplication(application_id);
        if (application == null) {
          application = null;
        }
        tmp3 = application;
      }
    }
    const preview_application_id = project.preview_application_id;
    tmp5 = null;
    if (null != preview_application_id) {
      tmp5 = null;
      const obj2 = ApplicationStore;
      if (ApplicationStore.isHydrated(preview_application_id)) {
        let application1 = obj2.getApplication(preview_application_id);
        if (application1 == null) {
          application1 = null;
        }
        tmp5 = application1;
      }
    }
    result = null;
    if ("guild" === project.install_scope) {
      let guild = null;
      const conjureAllowableBotPermissions = conjureAppInServer.conjureAllowableBotPermissions;
      conjureAppInServer;
      if (null != project.guild_id) {
        guild = GuildStore.getGuild(project.guild_id);
      }
      result = conjureAllowableBotPermissions(project, guild, integrationStatus);
    }
    cover_image = undefined;
    if (integrationStatus != null) {
      cover_image = integrationStatus.cover_image;
    }
    preview_cover_image = undefined;
    if (integrationStatus != null) {
      preview_cover_image = integrationStatus.preview_cover_image;
    }
    tmp15 = null;
    if ("guild" === project.install_scope) {
      let prop;
      if (integrationStatus != null) {
        prop = integrationStatus.removed_bot_permissions;
      }
      if (prop == null) {
        prop = null;
      }
      tmp15 = prop;
    }
    return obj3;
  }
}
function conjurePublishChangesPlacement(project, publishStatus, pending) {
  let voiceChannel;
  let install_scope;
  if (project != null) {
    install_scope = project.install_scope;
  }
  let views1;
  const conjureViewPlacementForPublish = conjureViewPlacement.conjureViewPlacementForPublish;
  conjureViewPlacement;
  if (publishStatus != null) {
    views1 = publishStatus.views;
  }
  const result = conjureViewPlacementForPublish(views1, { personal: tmp6 });
  let views2;
  const resolveConjureEffectivePendingPlacement = conjurePendingViewPlacement.resolveConjureEffectivePendingPlacement;
  conjurePendingViewPlacement;
  if (publishStatus != null) {
    views2 = publishStatus.views;
  }
  const conjureEffectivePendingPlacement = resolveConjureEffectivePendingPlacement(views2, pending, { personal: tmp6 });
  let tmp11 = null;
  if (null != project) {
    tmp11 = placementMove(project, publishStatus, pending);
  }
  if (null != tmp11) {
    let views3;
    if (publishStatus != null) {
      views3 = publishStatus.views;
    }
    if (null != views3) {
      if (null != conjureEffectivePendingPlacement) {
        obj = { personal: "user" === install_scope, live: true, buildAppChannels: publishStatus.previewAppChannels };
        const tmp2Result4 = conjureViewPlacement;
        const result1 = tmp2Result4.initialConjureViewPlacement(publishStatus.views, obj);
        let result3 = result;
        if (result == null) {
          let result2 = result1;
          const conjureViewPlacementWire = conjureViewPlacement.conjureViewPlacementWire;
          conjureViewPlacement;
          if ("user" !== install_scope) {
            const tmp2Result6 = conjureViewPlacement;
            result2 = tmp2Result6.withConjureNewViewChannels(result1, publishStatus.views);
          }
          result3 = conjureViewPlacementWire(result2);
        }
        const obj2 = { activity: conjureEffectivePendingPlacement.activity, voice_channel: voiceChannel };
        const merged = Object.assign(result3);
        voiceChannel = null;
        if ("user" !== install_scope) {
          voiceChannel = conjureEffectivePendingPlacement.voiceChannel;
        }
        return obj2;
      }
    }
  } else if ("user" !== install_scope) {
    if (null != pending) {
      let requestedAppLauncher;
      if (publishStatus != null) {
        const views = publishStatus.views;
        if (views != null) {
          requestedAppLauncher = views.requestedAppLauncher;
        }
      }
    }
  }
  return result;
}
let ConjureProjectStore = ConjureProjectStore_mod;
const Permissions = Constants.Permissions;
let items = [ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL, ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL, ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY];
const set = new Set(items);
let items1 = [ConjureProjectTypes.ConjureSupportedSurface.BOT, ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD, ConjureProjectTypes.ConjureSupportedSurface.OVERLAY];
new Set(items1);
let items2 = [ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY, ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL];
const set2 = new Set(items2);
const map = new Map();
let closure_28 = [];
let result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishChanges.tsx");

export { conjurePublishChanges };
export function conjurePublishChangesListed(safetyHold) {
  let isConjureLiveResult = null != safetyHold && true !== safetyHold.safetyHold;
  if (isConjureLiveResult) {
    obj = ConjurePublishTypes;
    isConjureLiveResult = obj.isConjureLive(safetyHold.publishState);
  }
  return isConjureLiveResult;
}
export function conjurePublishIdentityKnown(arg0) {
  let liveApplication;
  let previewApplication;
  let project;
  ({ project, liveApplication, previewApplication } = arg0);
  obj = ConjureProjectTypes;
  const usesPreviewAppResult = obj.usesPreviewApp(project);
  let tmp2 = !usesPreviewAppResult;
  if (usesPreviewAppResult) {
    tmp2 = null != liveApplication && null != previewApplication;
  }
  return tmp2;
}
export { hydrateConjurePublishApplications };
export { readConjurePublishChangesInput };
export function readConjureRemovedAppChannels(views, arg1, arg2, arg3, arg4) {
  let closure_0;
  let closure_2;
  _require = arg1;
  let closure_1 = arg2;
  dependencyMap = arg3;
  let closure_3 = arg4;
  views = undefined;
  const conjureViewPlacementForMissingViews = require("conjureViewPlacement").conjureViewPlacementForMissingViews;
  require("conjureViewPlacement");
  if (views != null) {
    views = views.views;
  }
  const result = conjureViewPlacementForMissingViews(views);
  let appChannels;
  if (result != null) {
    appChannels = result.dropped.appChannels;
  }
  if (appChannels == null) {
    appChannels = [];
  }
  return Object.fromEntries(appChannels.flatMap((id) => {
    let items;
    let obj2;
    id = id.id;
    channel = channel.getChannel(id);
    if (null == channel) {
      items = [];
    } else {
      const items1 = [id, ];
      obj = { name: obj2.computeChannelName(channel, closure_2, closure_3), deletable: closure_1.can(constants.MANAGE_CHANNELS, channel) };
      items1[1] = obj;
      items = [items1];
      obj2 = ChannelStore(UserStore[23]);
    }
    return items;
  }));
}
export { conjurePublishChangesPlacement };
export function useConjurePublishChanges(projectId) {
  let pendingBotPermissions;
  let previewCoverImage;
  let prop2;
  let removedBotPermissions;
  let stateFromStores;
  let stateFromStores1;
  let status;
  _require = projectId;
  let tmp = _require;
  let tmp2 = status;
  obj = require("get initialized");
  let items = [ConjureProjectStore, ConjurePublishStatusStore, pendingBotPermissions, removedBotPermissions, previewCoverImage, stateFromStores];
  let items1 = [projectId];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    obj = readConjurePublishChangesInput(projectId);
    if (obj == null) {
      obj = { project: null, status: null, liveApplication: null, previewApplication: null, pendingBotPermissions: null, liveCoverImage: "t", previewCoverImage: "AnalyticEvents", removedBotPermissions: null };
    }
    return obj;
  }, items1);
  const project = stateFromStoresObject.project;
  status = stateFromStoresObject.status;
  const liveApplication = stateFromStoresObject.liveApplication;
  const previewApplication = stateFromStoresObject.previewApplication;
  pendingBotPermissions = stateFromStoresObject.pendingBotPermissions;
  const liveCoverImage = stateFromStoresObject.liveCoverImage;
  previewCoverImage = stateFromStoresObject.previewCoverImage;
  removedBotPermissions = stateFromStoresObject.removedBotPermissions;
  let obj2 = require("get initialized");
  const items2 = [ConjurePendingViewPlacementStore];
  const items3 = [projectId];
  stateFromStores = obj2.useStateFromStores(items2, () => {
    let pending = null;
    if (null != projectId) {
      pending = ConjurePendingViewPlacementStore.getPending(tmp);
    }
    return pending;
  }, items3);
  const items4 = [liveCoverImage, stateFromStores, closure_11, stateFromStores1];
  const items5 = [status];
  const obj3 = require("get initialized");
  stateFromStores1 = obj3.useStateFromStores(items4, () => {
    let constants;
    let closure_1 = PermissionStore;
    let closure_3 = RelationshipStore;
    let views;
    const conjureViewPlacementForMissingViews = conjureViewPlacement.conjureViewPlacementForMissingViews;
    const tmp = status;
    if (status != null) {
      views = tmp.views;
    }
    const result = conjureViewPlacementForMissingViews(views);
    let appChannels;
    if (result != null) {
      appChannels = result.dropped.appChannels;
    }
    if (appChannels == null) {
      appChannels = [];
    }
    return Object.fromEntries(appChannels.flatMap((id) => {
      let items;
      let obj2;
      id = id.id;
      channel = channel.getChannel(id);
      if (null == channel) {
        items = [];
      } else {
        const items1 = [id, ];
        obj = { name: obj2.computeChannelName(channel, closure_2, closure_3), deletable: closure_1.can(constants.MANAGE_CHANNELS, channel) };
        items1[1] = obj;
        items = [items1];
        obj2 = ChannelStore(UserStore[23]);
      }
      return items;
    }));
  }, items5, require("module_12").isEqual);
  const items6 = [project, status, liveApplication, previewApplication, pendingBotPermissions, liveCoverImage, previewCoverImage, removedBotPermissions, stateFromStores, stateFromStores1];
  const items7 = [status];
  const memo = previewApplication.useMemo(() => {
    let items;
    if (null == project) {
      items = [];
    } else {
      obj = { project: tmp, status, liveApplication, previewApplication, pendingBotPermissions, liveCoverImage, previewCoverImage, removedBotPermissions, pendingPlacement: stateFromStores, removedAppChannels: stateFromStores1 };
      items = conjurePublishChanges(obj);
    }
    return items;
  }, items6);
  const items8 = [project, status, stateFromStores];
  const memo1 = previewApplication.useMemo(() => {
    let views;
    const conjureViewPlacementForMissingViews = conjureViewPlacement.conjureViewPlacementForMissingViews;
    conjureViewPlacement;
    if (status != null) {
      views = status.views;
    }
    const result = conjureViewPlacementForMissingViews(views);
    let mapped;
    if (result != null) {
      const appChannels = result.dropped.appChannels;
      mapped = appChannels.map((id) => id.id);
    }
    if (mapped == null) {
      mapped = [];
    }
    return mapped;
  }, items7);
  let tmp9 = null != project;
  const memo2 = previewApplication.useMemo(() => conjurePublishChangesPlacement(project, status, stateFromStores), items8);
  const obj4 = previewApplication;
  if (tmp9) {
    const tmpResult = tmp(tmp2[13]);
    const usesPreviewAppResult = tmpResult.usesPreviewApp(project);
    let tmp11 = !usesPreviewAppResult;
    if (usesPreviewAppResult) {
      tmp11 = null != liveApplication && null != previewApplication;
    }
    tmp9 = tmp11;
  }
  closure_11 = tmp9;
  let tmp13 = null != project;
  if (tmp13) {
    let isConjureLiveResult = null != status && true !== status.safetyHold;
    if (isConjureLiveResult) {
      const tmpResult2 = tmp(tmp2[20]);
      isConjureLiveResult = tmpResult2.isConjureLive(status.publishState);
    }
    tmp13 = isConjureLiveResult;
  }
  ConjureProjectStore = tmp13;
  const items9 = [projectId, tmp13, tmp9];
  const effect = obj4.useEffect(() => {
    let tmp2 = null != projectId;
    const tmp = projectId;
    if (tmp2) {
      tmp2 = ConjureProjectStore;
    }
    if (tmp2) {
      tmp2 = !closure_11;
    }
    if (tmp2) {
      hydrateConjurePublishApplications(tmp);
    }
  }, items9);
  let prop;
  if (status != null) {
    let views = status.views;
    if (views != null) {
      prop = views.viewsWithoutAppChannel;
    }
  }
  if (prop == null) {
    prop = [];
  }
  let formatToPlainStringResult = null;
  if (0 !== prop.length) {
    const intl = tmp(tmp2[15]).intl;
    const formatToPlainString = intl.formatToPlainString;
    const obj5 = { used: tmp(tmp2[26]).CONJURE_MAX_VIEW_APP_CHANNELS, limit: tmp(tmp2[26]).CONJURE_MAX_VIEW_APP_CHANNELS };
    const ksmlIO = project(tmp2[16]).ksmlIO;
    formatToPlainStringResult = formatToPlainString(ksmlIO, obj5);
  }
  let prop1;
  if (status != null) {
    prop1 = status.pendingChangesSummary;
  }
  if (prop1 == null) {
    prop1 = closure_28;
  }
  const obj6 = { changes: memo, summaryItems: prop1, summaryLoading: true === prop2 && 0 === prop1.length, listed: tmp13, pendingBotPermissions, viewPlacement: memo2, appChannelsLimitCaption: formatToPlainStringResult, removedAppChannelIds: memo1 };
  prop2 = undefined;
  if (status != null) {
    prop2 = status.pendingChangesSummaryLoading;
  }
  return obj6;
}
