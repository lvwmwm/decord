// Module ID: 10947
// Function ID: 10948
// Name: ConjureInstallTarget
// Dependencies: [5, 7884, 2]
// Exports: claimConjureInstallGuild, conjureInstallGuildId, repairConjureGuildHints

// Module 10947 (ConjureInstallTarget)
import ConjureActionCreators from "ConjureActionCreators" /* 7884 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let obj = function _claimConjureInstallGuild() {
  obj = _asyncToGenerator(async (arg0, arg1) => {
    const install_scope = arg0;
    let closure_1 = arg1;
    let c3 = 0;
    let c2 = 0;
    return (async (arg0, value) => {
      let obj2;
      if (c2 === 2) {
        c2 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c2 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c2 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 3;
              return { value, done: true };
            } else {
              let tmp5 = "guild" === install_scope.install_scope;
              const tmp13 = closure_1;
              if (tmp5) {
                tmp5 = null == tmp12.guild_id;
              }
              if (tmp5) {
                c3 = 1;
                c2 = 1;
                const obj5 = { guild_id: tmp13 };
                const obj6 = { value: obj2.updateProjectSettings(install_scope.id, obj5), done: false };
                obj2 = ConjureActionCreators;
                return obj6;
              }
            }
          } else if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            return { value, done: true };
          }
          c2 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp8) {
          c2 = 3;
          throw tmp8;
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _repairConjureGuildHints() {
  obj = _asyncToGenerator(async (arg0, preview_guild_id) => {
    const install_scope = arg0;
    let c3 = 0;
    let c2 = 0;
    return (async (arg0, value) => {
      let obj2;
      if (c2 === 2) {
        c2 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c2 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c2 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 3;
              return { value, done: true };
            } else {
              const tmp4 = "guild" === install_scope.install_scope && tmp11.preview_guild_id !== tmp12;
              if (tmp4) {
                c3 = 1;
                c2 = 1;
                const obj5 = { preview_guild_id };
                const obj6 = { value: obj2.updateProjectSettings(install_scope.id, obj5), done: false };
                obj2 = ConjureActionCreators;
                return obj6;
              }
            }
          } else if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            return { value, done: true };
          }
          c2 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp7) {
          c2 = 3;
          throw tmp7;
        }
      }
    })();
  });
  return obj(...arguments);
};
const result = size.fileFinishedImporting("modules/conjure/publish/ConjureInstallTarget.tsx");

export function conjureInstallGuildId(project, arg1) {
  let install_scope;
  if (project != null) {
    install_scope = project.install_scope;
  }
  let guild_id = arg1;
  if ("guild" === install_scope) {
    guild_id = arg1;
    if (null != project.guild_id) {
      guild_id = project.guild_id;
    }
  }
  return guild_id;
}
export function claimConjureInstallGuild() {
  return obj(...arguments);
}
export function repairConjureGuildHints() {
  return obj(...arguments);
}
