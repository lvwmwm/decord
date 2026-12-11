// Module ID: 19081
// Function ID: 19082
// Name: useConjureProjectSettingsDraft
// Dependencies: [5, 32, 19, 5425, 504, 19082, 19058, 7881, 13900, 13899, 5426, 7736, 19084, 7815, 7846, 10839, 1113, 4381, 19063, 7813, 10852, 19085, 2]
// Exports: default

// Module 19081 (useConjureProjectSettingsDraft)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5426 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5425 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c5, c6, closure_0, importDefault, project;

let closure_7 = { mask: 0, value: 0 };
let result = size.fileFinishedImporting("modules/conjure/settings/useConjureProjectSettingsDraft.tsx");

export default function useConjureProjectSettingsDraft(arg0, value) {
  let _undefined;
  let _undefined2;
  let _undefined3;
  let _undefined4;
  let _undefined5;
  let c10;
  let c12;
  let c22;
  let c23;
  let c26;
  let c27;
  let callback10;
  let str3;
  let tmp11;
  let tmp41;
  let tmp43;
  let tmp47;
  let tmp49;
  let tmp78;
  _require = arg0;
  importDefault = value;
  let str = arg2;
  if (arg2 === undefined) {
    str = "all";
  }
  let obj = arg3;
  if (arg3 === undefined) {
    obj = {};
  }
  const saveTimeoutMs = obj.saveTimeoutMs;
  let changes;
  c10 = undefined;
  let closure_11;
  c12 = undefined;
  let iter;
  let closure_14;
  let first1;
  let closure_16;
  let closure_17;
  let first2;
  let closure_19;
  let first3;
  let closure_21;
  c22 = undefined;
  c23 = undefined;
  let closure_24;
  let closure_25;
  c26 = undefined;
  c27 = undefined;
  let closure_28;
  let closure_29;
  let trimmed;
  let num2;
  let num3;
  let closure_33;
  let closure_34;
  let closure_35;
  let roleIds;
  let closure_37;
  let closure_38;
  let closure_39;
  let closure_40;
  let setIcon;
  let setDescription;
  let setChecked;
  let setChecked2;
  let shareLinksEnabled2;
  let callback6;
  let tmp2 = _require;
  let tmp3 = str;
  let obj2 = require("get initialized");
  let items = [changes];
  let items1 = [arg0];
  const stateFromStores = obj2.useStateFromStores(items, () => ConjureProjectStore.getProject(closure_0), items1);
  let obj3 = require("useConjureLiveReloadSetting");
  const conjureLiveReloadSetting = obj3.useConjureLiveReloadSetting(arg0);
  const save = conjureLiveReloadSetting.save;
  let tmp6 = importDefault;
  let tmp7 = require("useConjureAppIdentityDraft")(arg0, "collaboration" !== str);
  changes = tmp7.changes;
  const commit = tmp7.commit;
  let obj4 = require("ConjureHostApproval");
  const conjureRequireHostApprovalSetting = obj4.useConjureRequireHostApprovalSetting(arg0);
  const save2 = conjureRequireHostApprovalSetting.save;
  let prop;
  if (stateFromStores != null) {
    prop = stateFromStores.collaborator_role_ids;
  }
  if (prop == null) {
    prop = [];
  }
  let obj5 = save;
  let str2;
  const useState = save.useState;
  if (stateFromStores != null) {
    str2 = stateFromStores.name;
  }
  if (str2 == null) {
    str2 = "";
  }
  let tmp9 = stateFromStores;
  let tmp10 = stateFromStores(useState(str2), 2);
  [tmp11, c10] = tmp10;
  const tmp12 = stateFromStores(obj5.useState(null), 2);
  let tmp14 = tmp12[1];
  closure_11 = tmp14;
  const first = tmp12[0];
  let tmp15 = stateFromStores(obj5.useState(tmp11), 2);
  [str3, c12] = tmp15;
  let tmp16 = commit;
  let tmp17 = stateFromStores(obj5.useState(commit), 2);
  iter = tmp17[0];
  let tmp18 = tmp17[1];
  closure_14 = tmp18;
  let tmp19 = stateFromStores(obj5.useState(() => {
    const items = [...prop];
    return items;
  }), 2);
  first1 = tmp19[0];
  let tmp20 = tmp19[1];
  closure_16 = tmp20;
  let tmp21 = tmp6(tmp3[8])(arg0);
  closure_17 = tmp21;
  const memo = obj5.useMemo(() => {
    const obj = closure_0(str[9]);
    return obj.conjureSharingOptions();
  }, []);
  let tmp23 = stateFromStores(obj5.useState(null), 2);
  first2 = tmp23[0];
  let tmp25 = tmp23[1];
  closure_19 = tmp25;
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
  const tmp9Result = tmp9(obj5.useState(tmp27), 2);
  if (tmp27 !== tmp9Result[0]) {
    let tmp30 = tmp9Result[1](tmp27);
    tmp18(tmp16);
    const items2 = [];
    let num = 0;
    let tmp32 = items2;
    let tmp33 = prop;
    let arraySpreadResult = HermesBuiltin.arraySpread(items2, prop, 0);
    tmp20(items2);
    tmp25(null);
    tmp14(null);
  }
  const tmp9Result7 = tmp9(obj5.useState(false), 2);
  first3 = tmp9Result7[0];
  closure_21 = tmp9Result7[1];
  [tmp41, c22] = tmp9(obj5.useState(null), 2);
  tmp9(obj5.useState(null), 2);
  [tmp43, c23] = tmp9(obj5.useState(null), 2);
  tmp9(obj5.useState(null), 2);
  const tmp9Result10 = tmp9(obj5.useState(null), 2);
  closure_24 = tmp9Result10[1];
  const first4 = tmp9Result10[0];
  closure_25 = obj5.useRef(0);
  [tmp47, c26] = tmp9(obj5.useState(null), 2);
  tmp9(obj5.useState(null), 2);
  [tmp49, c27] = tmp9(obj5.useState(false), 2);
  tmp9(obj5.useState(false), 2);
  closure_28 = obj5.useRef(null);
  closure_29 = obj5.useRef(false);
  trimmed = str3.trim();
  num2 = -1;
  if ("all" !== str) {
    let GUILD_COLLABORATION;
    if ("collaboration" === str) {
      GUILD_COLLABORATION = tmp2(tmp3[10]).ConjureProjectFlags.GUILD_COLLABORATION;
    } else {
      GUILD_COLLABORATION = ~tmp2(tmp3[10]).ConjureProjectFlags.GUILD_COLLABORATION;
    }
    num2 = GUILD_COLLABORATION;
  }
  let tmp55 = null;
  if ("all" === str) {
    tmp55 = first;
  }
  num3 = undefined;
  if (tmp55 != null) {
    num3 = tmp55.flags;
  }
  if (num3 == null) {
    let flags;
    if (stateFromStores != null) {
      flags = stateFromStores.flags;
    }
    num3 = flags;
  }
  if (num3 == null) {
    num3 = 0;
  }
  closure_33 = tmp57;
  const tmp2Result = tmp2(tmp3[11]);
  const conjureProjectAccessSettings = tmp2Result.getConjureProjectAccessSettings(tmp57);
  let isGuildCollaboration = conjureProjectAccessSettings.isGuildCollaboration;
  let shareLinksEnabled = first2;
  const isPublic = conjureProjectAccessSettings.isPublic;
  if (first2 == null) {
    shareLinksEnabled = tmp21.shareLinksEnabled;
  }
  let str4 = "public";
  if (!isPublic) {
    let tmp59 = null;
    if (null != shareLinksEnabled) {
      let str5 = "collaborators";
      if (shareLinksEnabled) {
        str5 = "link";
      }
      tmp59 = str5;
    }
    str4 = tmp59;
  }
  let tmp60 = tmp51 && null != first2 && first2 !== tmp21.shareLinksEnabled;
  closure_34 = tmp60;
  closure_35 = tmp61;
  roleIds = undefined;
  if (tmp55 != null) {
    roleIds = tmp55.roleIds;
  }
  if (roleIds == null) {
    roleIds = prop;
  }
  const tmp63 = null != stateFromStores && ((num3 & ~iter.mask | iter.value & iter.mask) ^ num3) & num2;
  closure_37 = tmp63;
  let tmp64 = "without_collaboration" !== str && tmp53;
  if (tmp64) {
    const tmp2Result2 = tmp2(tmp3[12]);
    tmp64 = !tmp2Result2.haveSameRoleIds(first1, roleIds);
  }
  closure_38 = tmp64;
  const tmp65 = null != stateFromStores && trimmed !== tmp11 || tmp63 || tmp60 || tmp64 || tmp7.changed;
  closure_39 = tmp65;
  let tmp66 = tmp65 || conjureLiveReloadSetting.changed || conjureRequireHostApprovalSetting.changed;
  closure_40 = tmp66;
  setIcon = tmp7.setIcon;
  setDescription = tmp7.setDescription;
  setChecked = conjureLiveReloadSetting.setChecked;
  setChecked2 = conjureRequireHostApprovalSetting.setChecked;
  const items3 = [setIcon];
  const items4 = [setDescription];
  const callback = obj5.useCallback((arg0) => {
    setIcon(arg0);
    closure_24(null);
  }, items3);
  const callback1 = obj5.useCallback((description) => {
    setDescription(description);
    closure_24(null);
  }, items4);
  const items5 = [num3];
  const callback2 = obj5.useCallback((arg0) => {
    _undefined(arg0);
    _undefined2(null);
    closure_24(null);
  }, []);
  shareLinksEnabled2 = tmp21.shareLinksEnabled;
  const items6 = [num3, shareLinksEnabled2];
  const callback3 = obj5.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    let closure_1 = arg1;
    const tmp = closure_14((value) => {
      let tmp3;
      value = value.value;
      const tmp2 = num3;
      if (closure_1) {
        tmp3 = value | tmp;
      } else {
        tmp3 = value & ~tmp;
      }
      return { mask: value.mask & ~closure_0 | (tmp3 ^ tmp2) & closure_0, value: tmp3 };
    });
    let tmp2 = _undefined3(null);
    let tmp3 = closure_24(null);
  }, items5);
  const items7 = [setChecked];
  const callback4 = obj5.useCallback((arg0) => {
    closure_0 = arg0;
    let tmp = closure_14((value) => {
      let tmp2;
      const PUBLIC = ConjureProjectTypes.ConjureProjectFlags.PUBLIC;
      const tmp = num3;
      if ("public" === closure_0) {
        tmp2 = value.value | PUBLIC;
      } else {
        tmp2 = value.value & ~PUBLIC;
      }
      return { mask: value.mask & ~PUBLIC | (tmp2 ^ tmp) & PUBLIC, value: tmp2 };
    });
    let tmp3 = null;
    let tmp2 = closure_19;
    if ("public" !== arg0) {
      tmp3 = null;
      if ("link" === arg0 !== shareLinksEnabled2) {
        tmp3 = tmp4;
      }
    }
    tmp2(tmp3);
    closure_24(null);
  }, items6);
  const callback5 = obj5.useCallback((arg0) => {
    setChecked(arg0);
    closure_24(null);
  }, items7);
  const items8 = [value, stateFromStores];
  callback6 = obj5.useCallback(saveTimeoutMs(function*(arg0, value) {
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
        return { value: "IconComponent", done: "IconComponent" };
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
            let closure_1 = tmp;
            closure_0 = undefined;
            value = undefined;
            if (null != stateFromStores) {
              if (null != closure_1) {
                if (null != stateFromStores.preview_application_id) {
                  if (ref.current !== closure_1) {
                    const obj13 = closure_0(closure_2[13]);
                    if (!obj13.approvesConjureProjectPermissions(integrationStatus.getIntegrationStatus(stateFromStores.id))) {
                      if (ref2.current) {
                        c5 = 3;
                        return { value: false, done: true };
                      } else {
                        ref2.current = true;
                        _undefined5(true);
                        c3 = 1;
                        c4 = 2;
                        c5 = 1;
                        const obj5 = { value: obj9.fetchConjureAppInGuild(stateFromStores, closure_1), done: false };
                        obj9 = closure_0(closure_2[14]);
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
          closure_129_29.current = false;
          closure_129_27(false);
          throw closure_2;
        } else if (2 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_129_29.current = false;
            closure_129_27(false);
            c5 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            closure_0 = value;
            if (false !== closure_0) {
              if (true === closure_0) {
                closure_129_28.current = closure_129_1;
              }
              c3 = 0;
              closure_129_29.current = false;
              closure_129_27(false);
              c5 = 3;
              return { value: true, done: true };
            } else {
              c4 = 3;
              c5 = 1;
              const obj8 = { value: obj6.requestConjureInstallConsent(closure_129_4.id, closure_129_1), done: false };
              obj6 = closure_0(closure_2[15]);
              return obj8;
            }
          }
        } else if (3 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_129_29.current = false;
            closure_129_27(false);
            c5 = 3;
            const obj10 = { value, done: true };
            return obj10;
          } else {
            c4 = 4;
            c5 = 1;
            const obj11 = { value: obj3.fetchConjureAppInGuild(closure_129_4, closure_129_1), done: false };
            obj3 = closure_0(closure_2[14]);
            return obj11;
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          closure_129_29.current = false;
          closure_129_27(false);
          c5 = 3;
          const obj12 = { value, done: true };
          return obj12;
        } else {
          value = tmp67;
          const tmp6 = value;
          if (tmp6) {
            closure_129_28.current = closure_129_1;
          }
          c3 = 0;
          closure_129_29.current = false;
          closure_129_27(false);
          c5 = 3;
          const obj = { value, done: true };
          return obj;
        }
      } catch (tmp60) {
        closure_2 = tmp60;
        if (0 === c3) {
          c5 = 3;
          throw tmp60;
        } else {
          c4 = 1;
        }
      }
    }
  }), items8);
  const useCallback = obj5.useCallback;
  _require = saveTimeoutMs(function*(arg0, value) {
    closure_0 = arg0;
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
        return { value: "IconComponent", done: "IconComponent" };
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
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_2 = tmp;
            let closure_1 = tmp4;
            const obj6 = closure_0;
            if (closure_0.length > closure_0(str[10]).MAX_PROJECT_COLLABORATOR_ROLES) {
              const intl = tmp25(tmp26[16]).intl;
              const formatToPlainString = intl.formatToPlainString;
              const obj4 = { max: closure_0(str[10]).MAX_PROJECT_COLLABORATOR_ROLES };
              prop = value(tmp26[17])["dH7+/Z"];
              _undefined3(formatToPlainString(prop, obj4));
              c5 = 3;
              return { value: false, done: true };
            } else {
              c3 = 1;
              if (obj6.some((item) => !closure_1_15.includes(item))) {
                c4 = 2;
                c5 = 1;
                const obj5 = { value: callback6(), done: false };
                return obj5;
              }
            }
          }
        } else if (1 === c4) {
          c3 = 0;
          c5 = 3;
          return { value: false, done: true };
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          c5 = 3;
          const obj = { value, done: true };
          return obj;
        } else if (!value) {
          c3 = 0;
          c5 = 3;
          return { value: false, done: true };
        }
        c3 = 0;
        closure_1_16(closure_0);
        _undefined3(null);
        closure_1_24(null);
        c5 = 3;
        return { value: true, done: true };
      } catch (tmp19) {
        if (0 === c3) {
          c5 = 3;
          throw tmp19;
        } else {
          c4 = 1;
        }
      }
    }
  });
  const items9 = [callback6, first1];
  const items10 = [roleIds];
  const callback7 = useCallback(function() {
    return closure_0(...arguments);
  }, items9);
  const items11 = [setChecked2];
  const callback8 = obj5.useCallback(() => {
    closure_14(closure_7);
    const items = [...roleIds];
    closure_16(items);
    _undefined3(null);
  }, items10);
  const callback9 = obj5.useCallback((arg0) => {
    setChecked2(arg0);
    _undefined4(null);
  }, items11);
  const items12 = [commit, iter, tmp57, tmp63, value, tmp66, changes, tmp61, num2, stateFromStores, arg0, tmp65, tmp64, save2, save, saveTimeoutMs, first3, str, first1, tmp21, tmp60, first2, trimmed];
  let obj6 = { iconURL: tmp7.iconURL, description: tmp7.description, liveReload: conjureLiveReloadSetting, hostApproval: conjureRequireHostApprovalSetting, name: str3, nameError: tmp41, nameChanged: tmp61, sharingMode: str4, sharingOptions: memo, canChangeSharing: tmp78, isGuildCollaboration, selectedRoleIds: first1, showsManageServerDefault: isGuildCollaboration, supportsVisibility: tmp51, supportsCollaboration: tmp52, supportsCollaboratorRoles: tmp53, checkingAppInGuild: tmp49, saving: first3, selectionError: tmp43, saveError: first4, experimentalError: tmp47, canSave: tmp66, handleIconChange: callback, handleNameChange: callback2, handleDescriptionChange: callback1, handleFlagChange: callback3, handleSharingModeChange: callback4, handleLiveReloadChange: callback5, handleRoleSelectionChange: callback7, flagsChanged: tmp63, rolesChanged: tmp64, revertCollaboration: callback8, ensureAppInGuild: callback6, handleRequireHostApprovalChange: callback9, submit: callback10 };
  tmp78 = tmp51;
  callback10 = obj5.useCallback(saveTimeoutMs(function*(arg0, value) {
    let _null;
    let closure_3;
    let items;
    let shareLinksEnabled;
    let tmp;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let tmp97;
      let c4;
      try {
        let closure_2;
        let result1;
        let items1;
        let obj;
        let awaitConjureSaveAnswer;
        c6 = 2;
        const tmp5 = flags;
        if (0 === flags) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            let obj3 = { value, done: true };
            return obj3;
          } else {
            closure_2 = tmp;
            let c1;
            result1 = undefined;
            tmp97 = undefined;
            items1 = undefined;
            flags = undefined;
            obj = function _saveRecord() {
              obj = saveTimeoutMs(function*(arg0, value) {
                let obj4;
                if (c4 === 2) {
                  c4 = 3;
                  throw new TypeError("Generator functions may not be called on executing generators");
                } else if (tmp4 === 3) {
                  if (arg0 === 1) {
                    throw value;
                  } else if (arg0 === 2) {
                    const obj2 = { value, done: true };
                    return obj2;
                  } else {
                    return { value: "IconComponent", done: "IconComponent" };
                  }
                } else {
                  try {
                    c4 = 2;
                    if (0 === c3) {
                      if (arg0 === 1) {
                        c4 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c4 = 3;
                        const obj3 = { value, done: true };
                        return obj3;
                      } else {
                        let tmp14;
                        let guild_id;
                        closure_2 = tmp;
                        value = undefined;
                        project = project.getProject(value);
                        const tmp42 = value;
                        value = project;
                        if (project == null) {
                          value = c4;
                        }
                        if ("all" === closure_2) {
                          tmp14 = closure_1_33;
                        } else {
                          flags = undefined;
                          if (value != null) {
                            flags = tmp8.flags;
                          }
                          guild_id = flags;
                          if (flags == null) {
                            guild_id = 0;
                          }
                          tmp14 = guild_id & ~closure_1_31 | closure_1_33 & closure_1_31;
                        }
                        value = tmp14;
                        const obj5 = {};
                        const merged = Object.assign(closure_1_6);
                        const tmp18 = closure_1_35;
                        if (tmp18) {
                          obj5.name = name;
                        }
                        let tmp20 = closure_1_37;
                        if (tmp20) {
                          obj5.flags = tmp14;
                        }
                        const tmp21 = closure_1_34;
                        if (tmp21) {
                          obj5.share_links_enabled = share_links_enabled;
                        }
                        let tmp23 = closure_1_38;
                        if (tmp23) {
                          const items = [];
                          HermesBuiltin.arraySpread(items, closure_1_15, 0);
                          obj5.collaborator_role_ids = items.sort();
                        }
                        if (tmp20) {
                          const tmp28 = tmp14 & closure_1_31;
                          tmp20 = tmp28 & closure_2_0(result1[10]).ConjureProjectFlags.GUILD_COLLABORATION;
                        }
                        guild_id = undefined;
                        if (value != null) {
                          guild_id = tmp8.guild_id;
                        }
                        let tmp32 = null == guild_id && null != guild_id;
                        if (tmp32) {
                          if (!tmp23) {
                            tmp23 = tmp20;
                          }
                          tmp32 = tmp23;
                        }
                        if (tmp32) {
                          obj5.guild_id = guild_id;
                        }
                        c3 = 1;
                        c4 = 1;
                        const obj6 = { value: obj4.updateProjectSettings(tmp42, obj5), done: false };
                        obj4 = closure_2_0(result1[19]);
                        return obj6;
                      }
                    } else if (arg0 === 1) {
                      c4 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c4 = 3;
                      const obj7 = { value, done: true };
                      return obj7;
                    } else {
                      c4 = 3;
                      obj = { value, done: true };
                      return obj;
                    }
                  } catch (tmp37) {
                    c4 = 3;
                    throw tmp37;
                  }
                }
              });
              return obj(...arguments);
            };
            if (null != stateFromStores) {
              const tmp109 = closure_40;
              if (tmp109) {
                const tmp60 = first3;
                if (!tmp60) {
                  let result = null;
                  if (closure_35) {
                    let obj4 = _null(closure_2[18]);
                    result = obj4.conjureProjectNameError(trimmed);
                  }
                  if (null != result) {
                    _undefined2(result);
                    c6 = 3;
                    return { value: "project", done: true };
                  } else {
                    closure_21(true);
                    closure_24(null);
                    _undefined4(null);
                    const sum = ref.current + 1;
                    ref.current = sum;
                    c1 = sum;
                    c4 = 2;
                    const tmp118 = closure_39;
                    if (tmp118) {
                      let obj6 = _null(closure_2[20]);
                      result1 = obj6.queueConjureProjectSave(closure_0, function saveRecord() {
                        return obj(...arguments);
                      });
                      awaitConjureSaveAnswer = _null(closure_2[21]).awaitConjureSaveAnswer;
                      const tmp92 = _null(closure_2[21]);
                      _null = saveTimeoutMs;
                      if (saveTimeoutMs == null) {
                        _null = null;
                      }
                      awaitConjureSaveAnswer = awaitConjureSaveAnswer(result1, _null);
                      flags = 3;
                      c6 = 1;
                      let obj5 = { value: awaitConjureSaveAnswer, done: false };
                      return obj5;
                    }
                  }
                }
              }
            }
            c6 = 3;
            return { value: null, done: true };
          }
        } else if (1 === tmp5) {
          c4 = 0;
          closure_130_21(false);
          throw tmp97;
        } else if (2 === tmp5) {
          const intl2 = _null(closure_2[16]).intl;
          closure_130_24(intl2.string(awaitConjureSaveAnswer(closure_2[17])["9JPr8h"]));
          c4 = 0;
          closure_130_21(false);
          c6 = 3;
          return { value: "project", done: true };
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          let tmp42 = closure_2;
          const tmp44 = closure_130_21(false);
          c6 = 3;
          let obj7 = { value, done: true };
          return obj7;
        } else {
          tmp97 = value;
          if (tmp97.answered) {
            let tmp21 = tmp97;
            flags = tmp97.value;
            let tmp23 = closure_130_30;
            const tmp24 = closure_130_10(closure_130_30);
            const obj8 = { flags, roleIds: items };
            items = [];
            let tmp28 = items;
            const arraySpreadResult = HermesBuiltin.arraySpread(items, closure_130_15, 0);
            const tmp30 = closure_130_11(obj8);
            awaitConjureSaveAnswer = closure_130_14;
            let tmp32 = closure_130_14(commit);
            if (null != closure_130_18) {
              awaitConjureSaveAnswer = closure_130_17;
              const setShareLinksEnabledResult = closure_130_17.setShareLinksEnabled(closure_130_18);
            }
            const tmp37 = closure_2;
            const tmp39 = closure_130_19(null);
            const tmp41 = closure_130_7();
          } else {
            items1 = [];
            HermesBuiltin.arraySpread(items1, closure_130_15, 0);
            obj = _null(closure_2[21]);
            const result2 = obj.handleLateConjureSave(result1, (flags) => {
              if (ref.current === awaitConjureSaveAnswer) {
                closure_2_10(trimmed);
                const obj = { flags, roleIds };
                closure_2_11(obj);
                closure_2_14((arg0) => {
                  let tmp = arg0;
                  if (arg0 === closure_1_13) {
                    tmp = closure_2_7;
                  }
                  return tmp;
                });
                if (null != first2) {
                  let tmp = shareLinksEnabled;
                  shareLinksEnabled.setShareLinksEnabled(tmp19);
                }
                closure_2_19((arg0) => {
                  let tmp = null;
                  if (arg0 !== closure_1_18) {
                    tmp = arg0;
                  }
                  return tmp;
                });
                commit(c6);
                closure_2_24(null);
              }
            });
            awaitConjureSaveAnswer = closure_130_24;
            let tmp14 = closure_2;
            const intl = _null(closure_2[16]).intl;
            const tmp17 = closure_130_24(intl.string(awaitConjureSaveAnswer(closure_2[17])["9JPr8h"]));
            c4 = 0;
            let tmp18 = closure_2;
            const tmp19 = closure_130_21;
            let tmp20 = closure_130_21(false);
            c6 = 3;
            return { value: "project", done: true };
          }
        }
        if (closure_130_5()) {
          let str2 = null;
          if (!closure_130_8()) {
            const intl4 = _null(closure_2[16]).intl;
            closure_130_26(intl4.string(awaitConjureSaveAnswer(closure_2[17])["9JPr8h"]));
            str2 = "experimental";
          }
          str = str2;
        } else {
          const intl3 = _null(closure_2[16]).intl;
          closure_130_24(intl3.string(awaitConjureSaveAnswer(closure_2[17]).XzkNBw));
          str = "project";
        }
        c4 = 0;
        closure_130_21(false);
        c6 = 3;
        const obj9 = { value: str, done: true };
        return obj9;
      } catch (tmp97) {
        if (0 === c4) {
          c6 = 3;
          throw tmp97;
        } else if (1 === tmp99) {
          flags = 1;
        } else {
          flags = 2;
        }
      }
    }
  }), items12);
  if (null != stateFromStores) {
    tmp78 = null != tmp21.shareLinksEnabled || tmp21.loadFailed;
    const tmp79 = null != tmp21.shareLinksEnabled || tmp21.loadFailed;
  }
  if (isGuildCollaboration) {
    isGuildCollaboration = 0 === first1.length;
  }
  if (tmp66) {
    tmp66 = "" !== trimmed;
  }
  return obj6;
};
