// Module ID: 19389
// Function ID: 19390
// Name: useConjureCollaboratorSettings
// Dependencies: [32, 5, 19, 5217, 5489, 5490, 19213, 7884, 19208, 19218, 10927, 1114, 4451, 2]
// Exports: default

// Module 19389 (useConjureCollaboratorSettings)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5490 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import GuildRoleStore from "GuildRoleStore" /* 5217 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5489 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c1, c5, closure_3, closure_5, closure_6, closure_7, importDefault, map;

const f119756 = (id) => id.id;
function existingRoleIds(arr, arr2) {
  if (0 === arr2.length) {
    return arr;
  } else {
    const _Set = Set;
    const self = this;
    const self2 = this;
    new Set(arr2.map(f119756));
    let found = arr.filter((item) => set.has(item));
    if (found.length === arr.length) {
      found = arr;
    }
    return found;
  }
}
let obj = function _saveRoleChange() {
  obj = _asyncToGenerator(async (arg0, guild_id, arg2) => {
    let closure_4;
    let closure_0 = arg0;
    let closure_2 = arg2;
    let c8 = 0;
    let c9 = 0;
    const iter = (async (arg0, value, arg2) => {
      let c2;
      let c3;
      if (c9 === 2) {
        c9 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let project;
          let items;
          c9 = 2;
          if (0 === c8) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c9 = 3;
              return { value, done: true };
            } else {
              closure_7 = tmp5;
              closure_6 = tmp;
              c2 = undefined;
              c3 = undefined;
              ({ added: c2, removed: c3 } = closure_2);
              project = undefined;
              closure_5 = undefined;
              items = undefined;
              c8 = 1;
              c9 = 1;
              return { value: "format", done: true };
            }
          } else {
            let flag;
            if (1 === c8) {
              if (arg0 === 1) {
                c9 = 3;
                throw value;
              } else if (arg0 === 2) {
                c9 = 3;
                return { value, done: true };
              } else {
                project = closure_135_7.getProject(closure_0);
                let prop;
                const tmp56 = closure_135_9;
                if (project != null) {
                  prop = project.collaborator_role_ids;
                }
                closure_3 = prop;
                if (prop == null) {
                  closure_3 = [];
                }
                closure_5 = tmp56(closure_3, closure_135_6.getSortedRoles(guild_id));
                project = 0;
                items = [];
                project = HermesBuiltin.arraySpread(items, closure_5.filter((item) => !closure_1_3.includes(item)), project);
                project = HermesBuiltin.arraySpread(items, c2.filter((item) => !closure_1_5.includes(item)), project);
                flag = items.length <= closure_135_0(closure_135_2[5]).MAX_PROJECT_COLLABORATOR_ROLES;
                if (flag) {
                  let haveSameRoleIdsResult = null != project;
                  if (haveSameRoleIdsResult) {
                    const collaborator_role_ids = project.collaborator_role_ids;
                    closure_5 = collaborator_role_ids;
                    const haveSameRoleIds = closure_135_0(closure_135_2[6]).haveSameRoleIds;
                    closure_135_0(closure_135_2[6]);
                    const tmp29 = items;
                    if (collaborator_role_ids == null) {
                      closure_5 = [];
                    }
                    haveSameRoleIdsResult = haveSameRoleIds(tmp29, closure_5);
                  }
                  flag = true;
                  if (!haveSameRoleIdsResult) {
                    let obj7;
                    const obj5 = { collaborator_role_ids: items.sort() };
                    const updateProjectSettings = closure_135_0(closure_135_2[7]).updateProjectSettings;
                    closure_135_0(closure_135_2[7]);
                    guild_id = undefined;
                    const tmp37 = closure_0;
                    if (project != null) {
                      guild_id = project.guild_id;
                    }
                    if (null == guild_id) {
                      obj7 = { guild_id };
                      const obj6 = { guild_id };
                    } else {
                      obj7 = {};
                    }
                    const merged = Object.assign(obj7);
                    c8 = 2;
                    c9 = 1;
                    const obj8 = { value: updateProjectSettings(tmp37, obj5), done: false };
                    return obj8;
                  }
                }
              }
            } else if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else {
              flag = true;
              if (arg0 === 2) {
                c9 = 3;
                return { value, done: true };
              }
            }
            c9 = 3;
            return { value: flag, done: true };
          }
        } catch (tmp48) {
          c9 = 3;
          throw tmp48;
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
let set = new Set();
const result = size.fileFinishedImporting("modules/conjure/collaborators/useConjureCollaboratorSettings.tsx");

export default function useConjureCollaboratorSettings(arg0, guildId) {
  let callback3;
  let handleFlagChange;
  let isGuildCollaboration;
  let selectedRoleIds;
  let selectionError;
  _require = arg0;
  importDefault = guildId;
  let tmp = require("useConjureProjectSettingsDraft")(arg0, guildId, "collaboration");
  ({ isGuildCollaboration, selectedRoleIds } = tmp);
  let saving = tmp.saving;
  ({ selectionError, handleFlagChange } = tmp);
  const handleRoleSelectionChange = tmp.handleRoleSelectionChange;
  const flagsChanged = tmp.flagsChanged;
  const rolesChanged = tmp.rolesChanged;
  const revertCollaboration = tmp.revertCollaboration;
  const submit = tmp.submit;
  const saveError = tmp.saveError;
  obj = require("conjureGuildPickerSources");
  const conjureGuildRoles = obj.useConjureGuildRoles(guildId);
  let items = [conjureGuildRoles, selectedRoleIds];
  const memo = handleRoleSelectionChange.useMemo(function() {
    let tmp = selectedRoleIds;
    const arr2 = conjureGuildRoles;
    if (0 !== conjureGuildRoles.length) {
      const _Set = Set;
      const self = this;
      const self2 = this;
      set = new Set(arr2.map(f119756));
      let found = arr.filter((item) => set.has(item));
      if (found.length === selectedRoleIds.length) {
        found = arr;
      }
      tmp = found;
    }
    return tmp;
  }, items);
  let items1 = [conjureGuildRoles, memo];
  const memo1 = handleRoleSelectionChange.useMemo(() => {
    map = new Map(conjureGuildRoles.map((id) => {
      const items = [id.id, id];
      return items;
    }));
    return memo.flatMap((item) => {
      let items1;
      const value = map.get(item);
      if (null != value) {
        const items = [value];
        items1 = items;
      } else {
        items1 = [];
      }
      return items1;
    });
  }, items1);
  let tmp4 = saving(handleRoleSelectionChange.useState(0), 2);
  let current = tmp4[0];
  let closure_13 = tmp4[1];
  const ref = handleRoleSelectionChange.useRef(0);
  const ref2 = handleRoleSelectionChange.useRef(false);
  const tmp6 = saving(handleRoleSelectionChange.useState(false), 2);
  const first1 = tmp6[0];
  let closure_17 = tmp6[1];
  const callback = handleRoleSelectionChange.useCallback((current) => {
    ref2.current = current;
    closure_17(current);
  }, []);
  const items2 = [arg0];
  const callback1 = handleRoleSelectionChange.useCallback(() => {
    current = ref2.current || set.has(closure_0);
    return current;
  }, items2);
  let tmp10 = saving(handleRoleSelectionChange.useState(null), 2);
  let closure_20 = tmp10[1];
  const items3 = [flagsChanged, first1, revertCollaboration, rolesChanged];
  const first2 = tmp10[0];
  const effect = handleRoleSelectionChange.useEffect(() => {
    let tmp = first1;
    if (!tmp) {
      tmp = !flagsChanged && !rolesChanged;
      const tmp3 = !flagsChanged && !rolesChanged;
    }
    if (!tmp) {
      revertCollaboration();
    }
  }, items3);
  const items4 = [arg0, revertCollaboration, current, saving, callback, submit];
  const effect1 = handleRoleSelectionChange.useEffect(() => {
    function save() {
      return obj(...arguments);
    }
    obj = function _save() {
      obj = _asyncToGenerator(async (arg0, value) => {
        if (c4 === 2) {
          c4 = 3;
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
            c4 = 2;
            if (0 === c1) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                closure_0 = tmp;
                set.add(closure_0);
                c3 = 1;
                c1 = 2;
                c4 = 1;
                const obj4 = { value: closure_1_9(), done: false };
                return obj4;
              }
            } else if (1 === tmp4) {
              c3 = 0;
              set.delete(closure_0);
              closure_1_18(false);
              throw closure_2;
            } else if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              set.delete(closure_0);
              closure_1_18(false);
              c4 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              if (null != value) {
                set();
              }
              c3 = 0;
              set.delete(closure_0);
              closure_1_18(false);
              c4 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp32) {
            closure_2 = tmp32;
            if (0 === c3) {
              c4 = 3;
              throw tmp32;
            } else {
              c1 = 1;
            }
          }
        }
      });
      return obj(...arguments);
    };
    let tmp = saving;
    if (!tmp) {
      const tmp3 = ref;
      tmp = current === ref.current;
    }
    if (!tmp) {
      const tmp4 = ref;
      ref.current = current;
      save();
    }
  }, items4);
  const items5 = [handleFlagChange, handleRoleSelectionChange, callback1, memo, selectedRoleIds, callback];
  const callback2 = handleRoleSelectionChange.useCallback((arg0) => {
    if (!callback1()) {
      callback(true);
      closure_20(null);
      handleFlagChange(ConjureProjectTypes.ConjureProjectFlags.GUILD_COLLABORATION, arg0);
      if (memo !== selectedRoleIds) {
        handleRoleSelectionChange(tmp11);
      }
      closure_13((arg0) => arg0 + 1);
    }
  }, items5);
  const useCallback = handleRoleSelectionChange.useCallback;
  _require = handleFlagChange(function*(arg0) {
    let c3;
    closure_0 = arg0;
    if (arg0 === 1) {
      throw arg1;
    }
    if (arg0 === 2) {
      return arg1;
    }
    obj = function _save2() {
      obj = closure_3_4(function*(arg0, value) {
        let obj3;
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
          let c4;
          try {
            let tmp5;
            c5 = 2;
            if (0 === c2) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c5 = 3;
                obj4 = { value, done: true };
                return obj4;
              } else {
                let closure_1 = tmp;
                tmp5 = closure_0;
                c4 = 2;
                if (closure_0) {
                  c2 = 3;
                  c5 = 1;
                  const obj5 = {
                    value: obj3.queueConjureProjectSave(closure_0, () => {
                                function saveRoleChange() {
                                  return closure_1_10(...arguments);
                                }
                                return saveRoleChange(closure_0, closure_1, closure_1_1);
                              }),
                    done: false
                  };
                  obj3 = closure_2_0(closure_2_2[10]);
                  return obj5;
                } else {
                  if (tmp5) {
                    const intl2 = closure_2_0(closure_2_2[11]).intl;
                    const formatToPlainString = intl2.formatToPlainString;
                    const obj6 = { max: closure_2_0(closure_2_2[5]).MAX_PROJECT_COLLABORATOR_ROLES };
                    const prop = obj4(closure_2_2[12])["dH7+/Z"];
                    closure_1_20(formatToPlainString(prop, obj6));
                  }
                  c4 = 1;
                }
              }
            } else if (1 === c2) {
              c4 = 0;
              set.delete(closure_0);
              closure_1_18(false);
              throw closure_3;
            } else if (2 === c2) {
              c4 = 1;
              const intl = closure_2_0(closure_2_2[11]).intl;
              closure_1_20(intl.string(obj4(closure_2_2[12])["9JPr8h"]));
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              set.delete(closure_0);
              closure_1_18(false);
              c5 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              tmp5 = !value;
            }
            c4 = 0;
            set.delete(closure_0);
            closure_1_18(false);
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          } catch (tmp46) {
            closure_3 = tmp46;
            if (0 === c4) {
              c5 = 3;
              throw tmp46;
            } else if (1 === tmp48) {
              c2 = 1;
            } else {
              c2 = 2;
            }
          }
        }
      });
      return obj(...arguments);
    };
    if (callback1()) {
      return false;
    }
    const flag = true;
    const tmp7 = callback(true);
    const tmp10 = closure_1_20(null);
    set.add(closure_0);
    let obj4 = { added: closure_0.filter((item) => !closure_1_11.includes(item)), removed: memo.filter((item) => !closure_0.includes(item)) };
    function save(value) {
      return obj(...arguments);
    }
    yield closure_1_5(closure_0);
    if (arg0 === 1) {
      throw arg1;
    }
    if (arg0 === 2) {
      return arg1;
    }
    let tmp5 = save(arg1);
    return true;
  });
  const items6 = [guildId, handleRoleSelectionChange, callback1, arg0, memo, callback];
  let obj2 = { collaborationEnabled: isGuildCollaboration, roleIds: memo, roles: memo1, showsManageServerDefault: isGuildCollaboration, saving, error: selectionError, setCollaborationEnabled: callback2, setRoleIds: callback3 };
  callback3 = useCallback(function(arg0) {
    return closure_0(...arguments);
  }, items6);
  if (isGuildCollaboration) {
    isGuildCollaboration = 0 === memo.length;
  }
  if (!saving) {
    saving = first1;
  }
  if (selectionError == null) {
    selectionError = saveError;
  }
  if (selectionError == null) {
    selectionError = first2;
  }
  return obj2;
};
