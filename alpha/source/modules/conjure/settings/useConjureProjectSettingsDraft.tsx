// Module ID: 18899
// Function ID: 18900
// Name: useConjureProjectSettingsDraft
// Dependencies: [5, 32, 19, 5370, 504, 18900, 18877, 7821, 13765, 13764, 5371, 7678, 18902, 7797, 7785, 10731, 1113, 4338, 18882, 7755, 2]
// Exports: default

// Module 18899 (useConjureProjectSettingsDraft)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5370 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c2, c4, c5, closure_0, closure_1, importDefault;

let result = size.fileFinishedImporting("modules/conjure/settings/useConjureProjectSettingsDraft.tsx");

export default function useConjureProjectSettingsDraft(arg0, arg1) {
  let callback10;
  let closure_10;
  let closure_18;
  let closure_21;
  let closure_22;
  let closure_23;
  let closure_24;
  let closure_25;
  let closure_8;
  let save2;
  let stateFromStores;
  let str2;
  let tmp11;
  let tmp13;
  let tmp14;
  let tmp40;
  let tmp41;
  let tmp47;
  let tmp49;
  let tmp51;
  let tmp53;
  let tmp55;
  let tmp84;
  _require = arg0;
  importDefault = arg1;
  let tmp2 = _require;
  let tmp3 = stateFromStores;
  let obj = require("get initialized");
  let items = [save2];
  let items1 = [arg0];
  stateFromStores = obj.useStateFromStores(items, () => ConjureProjectStore.getProject(closure_0), items1);
  let obj2 = require("useConjureLiveReloadSetting");
  const conjureLiveReloadSetting = obj2.useConjureLiveReloadSetting(arg0);
  const save = conjureLiveReloadSetting.save;
  let tmp6 = importDefault;
  const tmp7 = require("useConjureAppIdentityDraft")(arg0);
  const changes = tmp7.changes;
  const commit = tmp7.commit;
  let obj3 = require("ConjureHostApproval");
  const conjureRequireHostApprovalSetting = obj3.useConjureRequireHostApprovalSetting(arg0);
  save2 = conjureRequireHostApprovalSetting.save;
  let prop;
  if (stateFromStores != null) {
    prop = stateFromStores.collaborator_role_ids;
  }
  if (prop == null) {
    prop = [];
  }
  let obj4 = commit;
  let str;
  const useState = commit.useState;
  if (stateFromStores != null) {
    str = stateFromStores.name;
  }
  if (str == null) {
    str = "";
  }
  [tmp11, closure_8] = changes(useState(str), 2);
  const tmp10 = changes(useState(str), 2);
  [tmp13, tmp14] = changes(obj4.useState(null), 2);
  let closure_9 = tmp14;
  const tmp12 = changes(obj4.useState(null), 2);
  [str2, closure_10] = changes(obj4.useState(tmp11), 2);
  let num;
  const useState2 = obj4.useState;
  const tmp15 = changes(obj4.useState(tmp11), 2);
  if (stateFromStores != null) {
    num = stateFromStores.flags;
  }
  if (num == null) {
    num = 0;
  }
  const tmp9Result = changes(useState2(num), 2);
  let flags = tmp9Result[0];
  const tmp18 = tmp9Result[1];
  let closure_12 = tmp18;
  const tmp9Result11 = changes(obj4.useState(() => {
    const items = [...prop];
    return items;
  }), 2);
  const first1 = tmp9Result11[0];
  let closure_14 = tmp20;
  const tmp21 = tmp6(tmp3[8])(arg0);
  let closure_15 = tmp21;
  const memo = obj4.useMemo(() => {
    const obj = closure_0(stateFromStores[9]);
    return obj.conjureSharingOptions();
  }, []);
  const tmp9Result12 = changes(obj4.useState(null), 2);
  const first2 = tmp9Result12[0];
  let closure_17 = tmp25;
  let install_scope;
  if (stateFromStores != null) {
    install_scope = stateFromStores.install_scope;
  }
  let tmp27 = null;
  if ("guild" === install_scope) {
    let guild_id = stateFromStores.guild_id;
    if (guild_id == null) {
      guild_id = null;
    }
    tmp27 = guild_id;
  }
  const tmp9Result13 = changes(obj4.useState(tmp27), 2);
  if (tmp27 !== tmp9Result13[0]) {
    tmp9Result13[1](tmp27);
    let num2;
    if (stateFromStores != null) {
      num2 = stateFromStores.flags;
    }
    if (num2 == null) {
      num2 = 0;
    }
    tmp18(num2);
    const items2 = [];
    let tmp33 = prop;
    HermesBuiltin.arraySpread(items2, prop, 0);
    tmp9Result11[1](items2);
    tmp9Result12[1](null);
    tmp14(null);
  }
  let uses_preview_app;
  if (stateFromStores != null) {
    uses_preview_app = stateFromStores.uses_preview_app;
  }
  [tmp40, tmp41] = changes(obj4.useState(null), 2);
  let tmp42 = null != tmp40 && tmp40 === uses_preview_app;
  changes(obj4.useState(null), 2);
  if (tmp42) {
    tmp41(null);
  }
  const tmp9Result15 = changes(obj4.useState(false), 2);
  const first3 = tmp9Result15[0];
  let closure_20 = tmp9Result15[1];
  [tmp47, closure_21] = changes(obj4.useState(null), 2);
  changes(obj4.useState(null), 2);
  [tmp49, closure_22] = changes(obj4.useState(null), 2);
  changes(obj4.useState(null), 2);
  [tmp51, closure_23] = changes(obj4.useState(null), 2);
  changes(obj4.useState(null), 2);
  [tmp53, closure_24] = changes(obj4.useState(null), 2);
  changes(obj4.useState(null), 2);
  [tmp55, closure_25] = changes(obj4.useState(false), 2);
  changes(obj4.useState(false), 2);
  let closure_26 = obj4.useRef(null);
  let closure_27 = obj4.useRef(false);
  const trimmed = str2.trim();
  let result = null != stateFromStores;
  if (result) {
    const tmp2Result = tmp2(tmp3[10]);
    result = tmp2Result.projectSupportsVisibility(stateFromStores);
  }
  let result1 = tmp58 && null != arg1;
  if (result1) {
    const tmp2Result4 = tmp2(tmp3[10]);
    result1 = tmp2Result4.projectSupportsCollaboratorRoles(stateFromStores);
  }
  const tmp2Result5 = tmp2(tmp3[11]);
  const conjureProjectAccessSettings = tmp2Result5.getConjureProjectAccessSettings(flags);
  let isGuildCollaboration = conjureProjectAccessSettings.isGuildCollaboration;
  let shareLinksEnabled = first2;
  const isPublic = conjureProjectAccessSettings.isPublic;
  if (first2 == null) {
    shareLinksEnabled = tmp21.shareLinksEnabled;
  }
  let str3 = "public";
  if (!isPublic) {
    let tmp61 = null;
    if (null != shareLinksEnabled) {
      let str4 = "collaborators";
      if (shareLinksEnabled) {
        str4 = "link";
      }
      tmp61 = str4;
    }
    str3 = tmp61;
  }
  let closure_30 = tmp62;
  let closure_31 = tmp63;
  let tmp64 = result;
  if (tmp64) {
    let num4;
    if (tmp13 != null) {
      num4 = tmp13.flags;
    }
    if (num4 == null) {
      flags = undefined;
      if (stateFromStores != null) {
        flags = stateFromStores.flags;
      }
      num4 = flags;
    }
    if (num4 == null) {
      num4 = 0;
    }
    tmp64 = flags !== num4;
  }
  let closure_32 = tmp64;
  let tmp66 = result1;
  if (tmp66) {
    let roleIds;
    const haveSameRoleIds = tmp2(tmp3[12]).haveSameRoleIds;
    tmp2(tmp3[12]);
    if (tmp13 != null) {
      roleIds = tmp13.roleIds;
    }
    if (roleIds == null) {
      roleIds = prop;
    }
    tmp66 = !haveSameRoleIds(first1, roleIds);
  }
  let closure_33 = tmp66;
  let flag = tmp40;
  if (tmp40 == null) {
    flag = uses_preview_app;
  }
  if (flag == null) {
    flag = false;
  }
  let closure_35 = tmp70;
  const tmp71 = null != stateFromStores && trimmed !== tmp11 || tmp64 || result && null != first2 && first2 !== tmp21.shareLinksEnabled || tmp66 || null != uses_preview_app && null != tmp40 || tmp7.changed;
  let closure_36 = tmp71;
  let tmp72 = tmp71 || conjureLiveReloadSetting.changed || conjureRequireHostApprovalSetting.changed;
  let closure_37 = tmp72;
  const setIcon = tmp7.setIcon;
  const setDescription = tmp7.setDescription;
  const setChecked = conjureLiveReloadSetting.setChecked;
  const setChecked2 = conjureRequireHostApprovalSetting.setChecked;
  const items3 = [setIcon];
  const items4 = [setDescription];
  const callback = obj4.useCallback((arg0) => {
    setIcon(arg0);
    closure_23(null);
  }, items3);
  const callback1 = obj4.useCallback((description) => {
    setDescription(description);
    closure_23(null);
  }, items4);
  const callback2 = obj4.useCallback((arg0) => {
    closure_10(arg0);
    closure_21(null);
    closure_23(null);
  }, []);
  const callback3 = obj4.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    const tmp = closure_12((arg0) => {
      let tmp2;
      if (closure_1) {
        tmp2 = arg0 | tmp;
      } else {
        tmp2 = arg0 & ~tmp;
      }
      return tmp2;
    });
    let tmp2 = closure_22(null);
    closure_23(null);
  }, []);
  const callback4 = obj4.useCallback((arg0) => {
    closure_0 = arg0;
    closure_12((arg0) => {
      let tmp3;
      if ("public" === closure_0) {
        tmp3 = arg0 | closure_2_0(stateFromStores[10]).ConjureProjectFlags.PUBLIC;
      } else {
        tmp3 = arg0 & ~closure_2_0(stateFromStores[10]).ConjureProjectFlags.PUBLIC;
      }
      return tmp3;
    });
    let tmp3 = null;
    const tmp2 = closure_17;
    if ("public" !== arg0) {
      tmp3 = "link" === arg0;
    }
    tmp2(tmp3);
    closure_23(null);
  }, []);
  const items5 = [setChecked];
  const callback5 = obj4.useCallback((arg0) => {
    tmp41(arg0);
    closure_23(null);
  }, []);
  const callback6 = obj4.useCallback((arg0) => {
    setChecked(arg0);
    closure_23(null);
  }, items5);
  const items6 = [arg1, stateFromStores];
  const callback7 = obj4.useCallback(save(function*(arg0, value) {
    let closure_2;
    let obj3;
    let obj6;
    let obj9;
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
        return { value: "JSON", done: "JSON" };
      }
    } else {
      let c3;
      try {
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_1 = tmp;
            closure_0 = undefined;
            value = undefined;
            if (null != stateFromStores) {
              if (null != closure_1) {
                if (null != stateFromStores.preview_application_id) {
                  if (ref.current !== closure_1) {
                    const obj13 = closure_0(stateFromStores[13]);
                    if (!obj13.approvesConjureProjectPermissions(integrationStatus.getIntegrationStatus(stateFromStores.id))) {
                      if (ref2.current) {
                        c5 = 3;
                        return { value: false, done: true };
                      } else {
                        ref2.current = true;
                        closure_25(true);
                        c3 = 1;
                        c4 = 2;
                        c5 = 1;
                        const obj5 = { value: obj9.fetchConjureAppInGuild(stateFromStores, closure_1), done: false };
                        obj9 = closure_0(stateFromStores[14]);
                        return obj5;
                      }
                    }
                  }
                }
              }
            }
            c5 = 3;
            return { value: true, done: true };
          }
        } else if (1 === c4) {
          c3 = 0;
          closure_129_27.current = false;
          closure_129_25(false);
          throw stateFromStores;
        } else if (2 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_129_27.current = false;
            closure_129_25(false);
            c5 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            closure_0 = value;
            if (false !== closure_0) {
              if (true === closure_0) {
                closure_129_26.current = closure_129_1;
              }
              c3 = 0;
              closure_129_27.current = false;
              closure_129_25(false);
              c5 = 3;
              return { value: true, done: true };
            } else {
              c4 = 3;
              c5 = 1;
              const obj8 = { value: obj6.requestConjureInstallConsent(closure_129_2.id, closure_129_1), done: false };
              obj6 = closure_0(stateFromStores[15]);
              return obj8;
            }
          }
        } else if (3 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_129_27.current = false;
            closure_129_25(false);
            c5 = 3;
            const obj10 = { value, done: true };
            return obj10;
          } else {
            c4 = 4;
            c5 = 1;
            const obj11 = { value: obj3.fetchConjureAppInGuild(closure_129_2, closure_129_1), done: false };
            obj3 = closure_0(stateFromStores[14]);
            return obj11;
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          closure_129_27.current = false;
          closure_129_25(false);
          c5 = 3;
          const obj12 = { value, done: true };
          return obj12;
        } else {
          value = tmp67;
          const tmp6 = value;
          if (tmp6) {
            closure_129_26.current = closure_129_1;
          }
          c3 = 0;
          closure_129_27.current = false;
          closure_129_25(false);
          c5 = 3;
          const obj = { value, done: true };
          return obj;
        }
      } catch (tmp60) {
        stateFromStores = tmp60;
        if (0 === c3) {
          c5 = 3;
          throw tmp60;
        } else {
          c4 = 1;
        }
      }
    }
  }), items6);
  const useCallback = obj4.useCallback;
  _require = save(function*(arg0, value) {
    let tmp14;
    closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "JSON" };
      }
    } else {
      let c3;
      try {
        let apply;
        c4 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_1 = tmp14;
            const obj6 = closure_0;
            apply = undefined;
            if (closure_0.length > closure_0(stateFromStores[10]).MAX_PROJECT_COLLABORATOR_ROLES) {
              const intl = tmp18(tmp19[16]).intl;
              const formatToPlainString = intl.formatToPlainString;
              const obj4 = { max: closure_0(stateFromStores[10]).MAX_PROJECT_COLLABORATOR_ROLES };
              prop = closure_2_1(tmp19[17])["dH7+/Z"];
              closure_1_22(formatToPlainString(prop, obj4));
            } else {
              apply = function apply() {
                closure_2_14(closure_0);
                closure_2_22(null);
                closure_2_23(null);
              };
              if (obj6.some((item) => !closure_1_13.includes(item))) {
                c3 = 1;
                c2 = 2;
                c4 = 1;
                const obj5 = { value: callback7(), done: false };
                return obj5;
              } else {
                apply();
              }
            }
          }
        } else if (1 === tmp3) {
          c3 = 0;
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          if (value) {
            apply();
          }
          c3 = 0;
        }
        c4 = 3;
        return { value: "JSON", done: "JSON" };
      } catch (tmp13) {
        tmp14 = c3;
        if (0 === c3) {
          c4 = 3;
          throw tmp13;
        } else {
          c2 = 1;
        }
      }
    }
  });
  const items7 = [callback7, first1];
  const items8 = [setChecked2];
  const callback8 = useCallback(function() {
    return closure_0(...arguments);
  }, items7);
  const callback9 = obj4.useCallback((arg0) => {
    setChecked2(arg0);
    closure_24(null);
  }, items8);
  const items9 = [commit, flags, tmp64, arg1, tmp72, changes, isGuildCollaboration, tmp63, tmp70, flag, stateFromStores, arg0, tmp71, tmp66, save2, save, first3, first1, tmp21, tmp62, first2, trimmed];
  let obj5 = { iconURL: tmp7.iconURL, description: tmp7.description, liveReload: conjureLiveReloadSetting, hostApproval: conjureRequireHostApprovalSetting, name: str2, nameError: tmp47, nameChanged: tmp63, sharingMode: str3, sharingOptions: memo, canChangeSharing: tmp84, isGuildCollaboration, usesPreviewApp: flag, canChangePreviewApp: tmp69, selectedRoleIds: first1, showsManageServerDefault: isGuildCollaboration, supportsVisibility: result, supportsCollaboration: tmp58, supportsCollaboratorRoles: result1, checkingAppInGuild: tmp55, saving: first3, selectionError: tmp49, saveError: tmp51, experimentalError: tmp53, canSave: tmp72, handleIconChange: callback, handleNameChange: callback2, handleDescriptionChange: callback1, handleFlagChange: callback3, handleSharingModeChange: callback4, handleUsesPreviewAppChange: callback5, handleLiveReloadChange: callback6, handleRoleSelectionChange: callback8, ensureAppInGuild: callback7, handleRequireHostApprovalChange: callback9, submit: callback10 };
  tmp84 = result;
  callback10 = obj4.useCallback(save(function*(arg0, value) {
    let closure_2;
    let guild_id;
    let items1;
    let obj4;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: "JSON" };
      }
    } else {
      let c3;
      try {
        let str;
        c4 = 2;
        if (0 === guild_id) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            if (null != stateFromStores) {
              const tmp104 = closure_37;
              if (tmp104) {
                const tmp33 = first3;
                if (!tmp33) {
                  let result = null;
                  if (closure_31) {
                    const obj2 = tmp(stateFromStores[18]);
                    result = obj2.conjureProjectNameError(trimmed);
                  }
                  if (null != result) {
                    closure_21(result);
                    c4 = 3;
                    return { value: "project", done: true };
                  } else {
                    const obj6 = {};
                    const merged = Object.assign(changes);
                    if (closure_31) {
                      obj6.name = trimmed;
                    }
                    let tmp40 = closure_32;
                    if (tmp40) {
                      obj6.flags = flags;
                    }
                    const tmp42 = closure_30;
                    if (tmp42) {
                      obj6.share_links_enabled = first2;
                    }
                    let tmp44 = closure_33;
                    if (tmp44) {
                      const items = [];
                      HermesBuiltin.arraySpread(items, first1, 0);
                      obj6.collaborator_role_ids = items.sort();
                    }
                    const tmp48 = closure_35;
                    if (tmp48) {
                      obj6.uses_preview_app = false;
                    }
                    let tmp50 = null == tmp103.guild_id && null != guild_id;
                    if (tmp50) {
                      if (!tmp44) {
                        if (tmp40) {
                          tmp40 = isGuildCollaboration;
                        }
                        tmp44 = tmp40;
                      }
                      tmp50 = tmp44;
                    }
                    if (tmp50) {
                      obj6.guild_id = guild_id;
                    }
                    closure_20(true);
                    closure_23(null);
                    closure_24(null);
                    c3 = 2;
                    const tmp59 = closure_36;
                    if (tmp59) {
                      guild_id = 3;
                      c4 = 1;
                      const obj7 = { value: obj4.updateProjectSettings(tmp, obj6), done: false };
                      obj4 = tmp(stateFromStores[19]);
                      return obj7;
                    }
                  }
                }
              }
            }
            c4 = 3;
            return { value: null, done: true };
          }
        } else if (1 === guild_id) {
          c3 = 0;
          closure_128_20(false);
          throw stateFromStores;
        } else if (2 === guild_id) {
          const intl = tmp(stateFromStores[16]).intl;
          closure_128_23(intl.string(guild_id(stateFromStores[17])["9JPr8h"]));
          c3 = 0;
          closure_128_20(false);
          c4 = 3;
          return { value: "project", done: true };
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          closure_128_20(false);
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          closure_128_8(closure_128_28);
          const obj8 = { flags: closure_128_11, roleIds: items1 };
          items1 = [];
          HermesBuiltin.arraySpread(items1, closure_128_13, 0);
          closure_128_9(obj8);
          if (null != closure_128_16) {
            closure_128_15.setShareLinksEnabled(closure_128_16);
          }
          closure_128_17(null);
          closure_128_5();
        }
        if (closure_128_3()) {
          let str2 = null;
          if (!closure_128_6()) {
            const intl3 = tmp(stateFromStores[16]).intl;
            closure_128_24(intl3.string(guild_id(stateFromStores[17])["9JPr8h"]));
            str2 = "experimental";
          }
          str = str2;
        } else {
          const intl2 = tmp(stateFromStores[16]).intl;
          closure_128_23(intl2.string(guild_id(stateFromStores[17]).XzkNBw));
          str = "project";
        }
        c3 = 0;
        closure_128_20(false);
        c4 = 3;
        const obj9 = { value: str, done: true };
        return obj9;
      } catch (tmp85) {
        stateFromStores = tmp85;
        if (0 === c3) {
          c4 = 3;
          throw tmp85;
        } else if (1 === tmp87) {
          guild_id = 1;
        } else {
          guild_id = 2;
        }
      }
    }
  }), items9);
  if (result) {
    const tmp85 = null != tmp21.shareLinksEnabled || tmp21.loadFailed;
    tmp84 = tmp85;
  }
  if (isGuildCollaboration) {
    isGuildCollaboration = 0 === first1.length;
  }
  if (tmp72) {
    tmp72 = "" !== trimmed;
  }
  return obj5;
};
