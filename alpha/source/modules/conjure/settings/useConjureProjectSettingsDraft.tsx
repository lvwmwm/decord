// Module ID: 11073
// Function ID: 11074
// Name: useConjureProjectSettingsDraft
// Dependencies: [5, 32, 19, 5552, 504, 11074, 11077, 11079, 11081, 5553, 7906, 11082, 11084, 11085, 7992, 8040, 11086, 1114, 4499, 11146, 7989, 11066, 11147, 2]
// Exports: default

// Module 11073 (useConjureProjectSettingsDraft)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import useConjureSharingMode from "useConjureSharingMode" /* 11084 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c5, c6, closure_0, closure_3, importDefault, project;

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
  let callback14;
  let setShareLinksEnabled;
  let shareLinksEnabled;
  let str3;
  let tmp12;
  let tmp41;
  let tmp43;
  let tmp47;
  let tmp49;
  let tmp92;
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
  let first2;
  let closure_18;
  setShareLinksEnabled = undefined;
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
  let c34;
  let share_links_enabled;
  let closure_36;
  let install_scope1;
  let closure_38;
  let roleIds;
  let closure_40;
  let closure_41;
  let closure_42;
  let closure_43;
  let setIcon;
  let clearIcon;
  let setDescription;
  let setCover;
  let setScreenshotCover;
  let clearCover;
  let setChecked;
  let setChecked2;
  let callback10;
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
  let tmp7 = "collaboration" !== str;
  const tmp8 = require("useConjureAppIdentityDraft")(arg0, tmp7);
  changes = tmp8.changes;
  const commit = tmp8.commit;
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
  let tmp10 = stateFromStores;
  let tmp11 = stateFromStores(useState(str2), 2);
  [tmp12, c10] = tmp11;
  let tmp13 = stateFromStores(obj5.useState(null), 2);
  let tmp15 = tmp13[1];
  closure_11 = tmp15;
  const first = tmp13[0];
  let tmp16 = stateFromStores(obj5.useState(tmp12), 2);
  [str3, c12] = tmp16;
  let tmp17 = commit;
  let tmp18 = stateFromStores(obj5.useState(commit), 2);
  iter = tmp18[0];
  let tmp19 = tmp18[1];
  closure_14 = tmp19;
  let tmp20 = stateFromStores(obj5.useState(null), 2);
  first1 = tmp20[0];
  closure_16 = tmp22;
  let tmp23 = stateFromStores(obj5.useState(() => {
    const items = [...prop];
    return items;
  }), 2);
  first2 = tmp23[0];
  let tmp24 = tmp23[1];
  closure_18 = tmp24;
  let tmp25 = tmp6(tmp3[8])(arg0);
  ({ shareLinksEnabled, setShareLinksEnabled } = tmp25);
  let install_scope;
  const loadFailed = tmp25.loadFailed;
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
  const tmp10Result = tmp10(obj5.useState(tmp27), 2);
  if (tmp27 !== tmp10Result[0]) {
    let tmp30 = tmp10Result[1](tmp27);
    tmp19(tmp17);
    tmp20[1](null);
    const items2 = [];
    let num = 0;
    let tmp33 = items2;
    let tmp34 = prop;
    let arraySpreadResult = HermesBuiltin.arraySpread(items2, prop, 0);
    tmp24(items2);
    tmp15(null);
  }
  const tmp10Result7 = tmp10(obj5.useState(false), 2);
  first3 = tmp10Result7[0];
  closure_21 = tmp10Result7[1];
  [tmp41, c22] = tmp10(obj5.useState(null), 2);
  tmp10(obj5.useState(null), 2);
  [tmp43, c23] = tmp10(obj5.useState(null), 2);
  tmp10(obj5.useState(null), 2);
  const tmp10Result10 = tmp10(obj5.useState(null), 2);
  closure_24 = tmp10Result10[1];
  const first4 = tmp10Result10[0];
  closure_25 = obj5.useRef(0);
  [tmp47, c26] = tmp10(obj5.useState(null), 2);
  tmp10(obj5.useState(null), 2);
  [tmp49, c27] = tmp10(obj5.useState(false), 2);
  tmp10(obj5.useState(false), 2);
  closure_28 = obj5.useRef(null);
  closure_29 = obj5.useRef(false);
  trimmed = str3.trim();
  num2 = -1;
  if ("all" !== str) {
    let GUILD_COLLABORATION;
    if ("collaboration" === str) {
      GUILD_COLLABORATION = tmp2(tmp3[9]).ConjureProjectFlags.GUILD_COLLABORATION;
    } else {
      GUILD_COLLABORATION = ~tmp2(tmp3[9]).ConjureProjectFlags.GUILD_COLLABORATION;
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
  const tmp2Result = tmp2(tmp3[10]);
  let isGuildCollaboration = tmp2Result.getConjureProjectAccessSettings(tmp57).isGuildCollaboration;
  let tmp58 = null;
  if (null != stateFromStores) {
    let obj6 = { flags: num3 };
    const tmp60 = stateFromStores;
    let merged = Object.assign(stateFromStores);
    tmp58 = obj6;
  }
  let conjureSharingModeResult = null;
  if (null != tmp58) {
    const tmp2Result4 = tmp2(tmp3[11]);
    conjureSharingModeResult = tmp2Result4.conjureSharingMode(tmp58, shareLinksEnabled);
  }
  c34 = conjureSharingModeResult;
  let tmp63 = first1;
  if (first1 == null) {
    tmp63 = conjureSharingModeResult;
  }
  let tmp64 = tmp51 && null == tmp63 && !loadFailed;
  let conjureSharingChangeResult = null;
  if (null != first1) {
    conjureSharingChangeResult = null;
    if (null != tmp58) {
      const tmp2Result5 = tmp2(tmp3[11]);
      conjureSharingChangeResult = tmp2Result5.conjureSharingChange(tmp58, shareLinksEnabled, first1);
    }
  }
  let tmp66;
  if (tmp7) {
    if (null != stateFromStores) {
      share_links_enabled = undefined;
      if (conjureSharingChangeResult != null) {
        share_links_enabled = conjureSharingChangeResult.share_links_enabled;
      }
      tmp66 = share_links_enabled;
    }
  }
  share_links_enabled = tmp66;
  closure_36 = tmp68;
  install_scope1 = undefined;
  if (stateFromStores != null) {
    install_scope1 = stateFromStores.install_scope;
  }
  const items3 = [install_scope1];
  let tmp71 = null != stateFromStores;
  const memo = obj5.useMemo(() => {
    const obj = useConjureSharingMode;
    return obj.conjureSharingOptions(install_scope1);
  }, items3);
  if (tmp71) {
    tmp71 = trimmed !== tmp12;
  }
  closure_38 = tmp71;
  roleIds = undefined;
  if (tmp55 != null) {
    roleIds = tmp55.roleIds;
  }
  if (roleIds == null) {
    roleIds = prop;
  }
  const tmp73 = null != stateFromStores && ((num3 & ~iter.mask | iter.value & iter.mask) ^ num3) & num2;
  closure_40 = tmp73;
  let tmp74 = "without_collaboration" !== str && tmp53;
  if (tmp74) {
    const tmp2Result6 = tmp2(tmp3[13]);
    tmp74 = !tmp2Result6.haveSameRoleIds(first2, roleIds);
  }
  closure_41 = tmp74;
  closure_42 = tmp75;
  let tmp76 = tmp75 || conjureLiveReloadSetting.changed || conjureRequireHostApprovalSetting.changed;
  closure_43 = tmp76;
  setIcon = tmp8.setIcon;
  clearIcon = tmp8.clearIcon;
  setDescription = tmp8.setDescription;
  setCover = tmp8.setCover;
  setScreenshotCover = tmp8.setScreenshotCover;
  clearCover = tmp8.clearCover;
  setChecked = conjureLiveReloadSetting.setChecked;
  setChecked2 = conjureRequireHostApprovalSetting.setChecked;
  const items4 = [setIcon];
  const items5 = [clearIcon];
  const callback = obj5.useCallback((arg0) => {
    setIcon(arg0);
    closure_24(null);
  }, items4);
  const items6 = [setCover];
  const callback1 = obj5.useCallback(() => {
    clearIcon();
    closure_24(null);
  }, items5);
  const items7 = [setScreenshotCover];
  const callback2 = obj5.useCallback((arg0) => {
    setCover(arg0);
    closure_24(null);
  }, items6);
  const items8 = [clearCover];
  const callback3 = obj5.useCallback((arg0) => {
    setScreenshotCover(arg0);
    closure_24(null);
  }, items7);
  const items9 = [setDescription];
  const callback4 = obj5.useCallback(() => {
    clearCover();
    closure_24(null);
  }, items8);
  const callback5 = obj5.useCallback((description) => {
    setDescription(description);
    closure_24(null);
  }, items9);
  const items10 = [num3];
  const callback6 = obj5.useCallback((arg0) => {
    _undefined(arg0);
    _undefined2(null);
    closure_24(null);
  }, []);
  const items11 = [num3, conjureSharingModeResult];
  const callback7 = obj5.useCallback((arg0, arg1) => {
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
  }, items10);
  const items12 = [setChecked];
  const callback8 = obj5.useCallback((arg0) => {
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
    let tmp2 = closure_16;
    if (arg0 !== c34) {
      tmp3 = arg0;
    }
    tmp2(tmp3);
    closure_24(null);
  }, items11);
  const callback9 = obj5.useCallback((arg0) => {
    setChecked(arg0);
    closure_24(null);
  }, items12);
  const items13 = [value, stateFromStores];
  callback10 = obj5.useCallback(saveTimeoutMs(function*(arg0, value) {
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
        return { value: "JSON", done: null };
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
                    const obj13 = closure_0(closure_2[14]);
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
                        obj9 = closure_0(closure_2[15]);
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
              obj6 = closure_0(closure_2[16]);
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
            obj3 = closure_0(closure_2[15]);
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
  }), items13);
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
        return { value: "JSON", done: null };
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
            if (closure_0.length > closure_0(str[9]).MAX_PROJECT_COLLABORATOR_ROLES) {
              const intl = tmp25(tmp26[17]).intl;
              const formatToPlainString = intl.formatToPlainString;
              const obj4 = { max: closure_0(str[9]).MAX_PROJECT_COLLABORATOR_ROLES };
              prop = value(tmp26[18])["dH7+/Z"];
              _undefined3(formatToPlainString(prop, obj4));
              c5 = 3;
              return { value: false, done: true };
            } else {
              c3 = 1;
              if (obj6.some((item) => !closure_1_17.includes(item))) {
                c4 = 2;
                c5 = 1;
                const obj5 = { value: callback10(), done: false };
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
        closure_1_18(closure_0);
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
  const items14 = [callback10, first2];
  const items15 = [roleIds];
  const callback11 = useCallback(function() {
    return closure_0(...arguments);
  }, items14);
  const items16 = [setChecked2];
  const callback12 = obj5.useCallback(() => {
    closure_14(closure_7);
    const items = [...roleIds];
    closure_18(items);
    _undefined3(null);
  }, items15);
  const callback13 = obj5.useCallback((arg0) => {
    setChecked2(arg0);
    _undefined4(null);
  }, items16);
  const items17 = [commit, iter, tmp57, tmp73, value, tmp76, changes, tmp71, num2, stateFromStores, arg0, tmp75, tmp74, save2, save, saveTimeoutMs, first3, str, first2, setShareLinksEnabled, tmp66, tmp68, first1, trimmed];
  let obj7 = { iconURL: tmp8.iconURL, coverURL: tmp8.coverURL, coverFromScreenshot: tmp8.coverFromScreenshot, description: tmp8.description, liveReload: conjureLiveReloadSetting, hostApproval: conjureRequireHostApprovalSetting, name: str3, nameError: tmp41, nameChanged: tmp71, sharingMode: tmp63, sharingOptions: memo, sharingLoading: tmp64, canChangeSharing: tmp92, isGuildCollaboration, selectedRoleIds: first2, showsManageServerDefault: isGuildCollaboration, supportsVisibility: tmp51, supportsCollaboration: tmp52, supportsCollaboratorRoles: tmp53, checkingAppInGuild: tmp49, saving: first3, selectionError: tmp43, saveError: first4, experimentalError: tmp47, canSave: tmp76, handleIconChange: callback, handleIconRemove: callback1, handleCoverChange: callback2, handleScreenshotCoverChange: callback3, handleCoverRemove: callback4, handleNameChange: callback6, handleDescriptionChange: callback5, handleFlagChange: callback7, handleSharingModeChange: callback8, handleLiveReloadChange: callback9, handleRoleSelectionChange: callback11, flagsChanged: tmp73, rolesChanged: tmp74, revertCollaboration: callback12, ensureAppInGuild: callback10, handleRequireHostApprovalChange: callback13, submit: callback14 };
  tmp92 = tmp51;
  callback14 = obj5.useCallback(saveTimeoutMs(function*(arg0, value) {
    let _null;
    let items;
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
        return { value: "JSON", done: null };
      }
    } else {
      let tmp101;
      let c4;
      try {
        let closure_2;
        let result1;
        let items1;
        let savedFlags;
        let savedShareLinks;
        let obj;
        let answered;
        c6 = 2;
        const tmp5 = value;
        if (0 === value) {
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
            tmp101 = undefined;
            items1 = undefined;
            value = undefined;
            savedFlags = undefined;
            savedShareLinks = undefined;
            obj = function _saveRecord() {
              const obj = saveTimeoutMs(function*(arg0, value) {
                let obj5;
                let tmp11;
                if (c5 === 2) {
                  c5 = 3;
                  throw new TypeError("Generator functions may not be called on executing generators");
                } else if (tmp5 === 3) {
                  if (arg0 === 1) {
                    throw value;
                  } else if (arg0 === 2) {
                    const obj2 = { value, done: true };
                    return obj2;
                  } else {
                    return { value: "JSON", done: null };
                  }
                } else {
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
                        let tmp19;
                        let guild_id;
                        closure_3 = tmp;
                        closure_2 = tmp2;
                        savedFlags = undefined;
                        project = project.getProject(savedFlags);
                        const tmp47 = savedFlags;
                        savedFlags = project;
                        if (project == null) {
                          savedFlags = c4;
                        }
                        if ("all" === closure_2) {
                          tmp19 = closure_1_33;
                        } else {
                          let flags;
                          if (savedFlags != null) {
                            flags = tmp13.flags;
                          }
                          guild_id = flags;
                          if (flags == null) {
                            guild_id = 0;
                          }
                          tmp19 = guild_id & ~closure_1_31 | closure_1_33 & closure_1_31;
                        }
                        savedFlags = tmp19;
                        const obj4 = {};
                        const merged = Object.assign(closure_1_6);
                        const tmp23 = closure_1_38;
                        if (tmp23) {
                          obj4.name = name;
                        }
                        let tmp25 = closure_1_40;
                        if (tmp25) {
                          obj4.flags = tmp19;
                        }
                        const tmp26 = closure_1_36;
                        if (tmp26) {
                          obj4.share_links_enabled = share_links_enabled;
                        }
                        let tmp28 = closure_1_41;
                        if (tmp28) {
                          const items = [];
                          HermesBuiltin.arraySpread(items, closure_1_17, 0);
                          obj4.collaborator_role_ids = items.sort();
                        }
                        if (tmp25) {
                          const tmp33 = tmp19 & closure_1_31;
                          tmp25 = tmp33 & value(result1[9]).ConjureProjectFlags.GUILD_COLLABORATION;
                        }
                        guild_id = undefined;
                        if (savedFlags != null) {
                          guild_id = tmp13.guild_id;
                        }
                        let tmp37 = null == guild_id && null != guild_id;
                        if (tmp37) {
                          if (!tmp28) {
                            tmp28 = tmp25;
                          }
                          tmp37 = tmp28;
                        }
                        if (tmp37) {
                          obj4.guild_id = guild_id;
                        }
                        c4 = 1;
                        c5 = 1;
                        const obj6 = { value: obj5.updateProjectSettings(tmp47, obj4), done: false };
                        obj5 = value(result1[20]);
                        return obj6;
                      }
                    } else if (arg0 === 1) {
                      c5 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c5 = 3;
                      const obj7 = { value, done: true };
                      return obj7;
                    } else {
                      value = { savedFlags, savedShareLinks: tmp11 };
                      tmp11 = undefined;
                      if (closure_1_36) {
                        tmp11 = share_links_enabled;
                      }
                      c5 = 3;
                      const obj8 = { value, done: true };
                      return obj8;
                    }
                  } catch (tmp42) {
                    c5 = 3;
                    throw tmp42;
                  }
                }
              });
              return obj(...arguments);
            };
            if (null != stateFromStores) {
              const tmp113 = closure_43;
              if (tmp113) {
                const tmp64 = first3;
                if (!tmp64) {
                  let result = null;
                  if (closure_38) {
                    let obj4 = _null(closure_2[19]);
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
                    const tmp122 = closure_42;
                    if (tmp122) {
                      let obj6 = _null(closure_2[21]);
                      result1 = obj6.queueConjureProjectSave(closure_0, function saveRecord() {
                        return obj(...arguments);
                      });
                      answered = _null(closure_2[22]).awaitConjureSaveAnswer;
                      const tmp96 = _null(closure_2[22]);
                      _null = saveTimeoutMs;
                      if (saveTimeoutMs == null) {
                        _null = null;
                      }
                      answered = answered(result1, _null);
                      value = 3;
                      c6 = 1;
                      let obj5 = { value: answered, done: false };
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
          throw tmp101;
        } else if (2 === tmp5) {
          const intl2 = _null(closure_2[17]).intl;
          closure_130_24(intl2.string(answered(closure_2[18])["9JPr8h"]));
          c4 = 0;
          closure_130_21(false);
          c6 = 3;
          return { value: "project", done: true };
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          let tmp47 = closure_130_21;
          closure_130_21(false);
          c6 = 3;
          let obj7 = { value, done: true };
          return obj7;
        } else {
          tmp101 = value;
          answered = tmp101.answered;
          if (answered) {
            value = tmp101.value;
            savedFlags = value.savedFlags;
            let tmp23 = value;
            savedShareLinks = value.savedShareLinks;
            let tmp25 = closure_130_30;
            let tmp26 = closure_130_10(closure_130_30);
            let obj8 = { flags: savedFlags, roleIds: items };
            let tmp28 = savedFlags;
            items = [];
            const arraySpreadResult = HermesBuiltin.arraySpread(items, closure_130_17, 0);
            const tmp32 = closure_130_11(obj8);
            let tmp33 = closure_130_14;
            answered = closure_130_14(commit);
            closure_130_16(null);
            let tmp37 = savedShareLinks;
            if (null != savedShareLinks) {
              const tmp42 = closure_130_19(savedShareLinks);
            }
            const tmp45 = closure_130_7();
          } else {
            items1 = [];
            HermesBuiltin.arraySpread(items1, closure_130_17, 0);
            obj = _null(closure_2[22]);
            let tmp11 = result1;
            const result2 = obj.handleLateConjureSave(result1, (savedShareLinks) => {
              let tmp;
              savedShareLinks = savedShareLinks.savedShareLinks;
              if (ref.current === answered) {
                closure_2_10(trimmed);
                const obj = { flags: tmp, roleIds };
                closure_2_11(obj);
                closure_2_14((arg0) => {
                  let tmp = arg0;
                  if (arg0 === closure_1_13) {
                    tmp = closure_2_7;
                  }
                  return tmp;
                });
                closure_2_16((arg0) => {
                  let tmp = null;
                  if (arg0 !== closure_1_15) {
                    tmp = arg0;
                  }
                  return tmp;
                });
                if (null != savedShareLinks) {
                  setShareLinksEnabled(savedShareLinks);
                }
                commit(c6);
                closure_2_24(null);
              }
            });
            const tmp13 = closure_130_24;
            const intl = _null(closure_2[17]).intl;
            const tmp18 = closure_130_24(intl.string(answered(closure_2[18])["9JPr8h"]));
            c4 = 0;
            let tmp19 = closure_2;
            answered = closure_130_21(false);
            c6 = 3;
            return { value: "project", done: true };
          }
        }
        if (closure_130_5()) {
          let str2 = null;
          if (!closure_130_8()) {
            const intl4 = _null(closure_2[17]).intl;
            closure_130_26(intl4.string(answered(closure_2[18])["9JPr8h"]));
            str2 = "experimental";
          }
          str = str2;
        } else {
          const intl3 = _null(closure_2[17]).intl;
          closure_130_24(intl3.string(answered(closure_2[18]).XzkNBw));
          str = "project";
        }
        c4 = 0;
        closure_130_21(false);
        c6 = 3;
        const obj9 = { value: str, done: true };
        return obj9;
      } catch (tmp101) {
        if (0 === c4) {
          c6 = 3;
          throw tmp101;
        } else if (1 === tmp103) {
          value = 1;
        } else {
          value = 2;
        }
      }
    }
  }), items17);
  if (null != stateFromStores) {
    tmp92 = !tmp64;
  }
  if (isGuildCollaboration) {
    isGuildCollaboration = 0 === first2.length;
  }
  if (tmp76) {
    tmp76 = "" !== trimmed;
  }
  return obj7;
};
