// Module ID: 10817
// Function ID: 10818
// Name: ConjureRemix
// Dependencies: [5, 5113, 7858, 5426, 7736, 572, 1113, 4381, 10818, 7822, 10819, 7813, 7820, 2]
// Exports: conjureCopyChangesType, createConjureRemix, isConjureRemixCreating, isValidCopyName

// Module 10817 (ConjureRemix)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5426 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7813 */;
import ConjureCreateErrors from "ConjureCreateErrors" /* 7820 */;
import ConjureWorkerTickets from "ConjureWorkerTickets" /* 7822 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import GuildStore from "GuildStore" /* 5113 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7858 */;
import Dispatcher from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c7, closure_8;

let hasOwnProperty;
let metroRequire;
function startRemix(id, guildId, arg2, onReserved) {
  let closure_7;
  let copy;
  let name;
  let obj3;
  let shareTicket;
  _require = id;
  ({ name, copy } = arg2);
  ({ preloadPreview: dependencyMap, shareTicket } = onReserved);
  onReserved = onReserved.onReserved;
  let closure_5;
  let closure_12;
  let nonce;
  let promise;
  let value = function _open() {
    let obj = _asyncToGenerator(async (arg0, value) => {
      let c2;
      let deleteProjectResult;
      function acceptOnOlderServer(id) {
        if (closure_8 == null) {
          const acceptRemix = c0(c2[8]).acceptRemix;
          c0(c2[8]);
          let tmp;
          const mintRemixTicket = c0(c2[9]).mintRemixTicket;
          id = v0.id;
          c0(c2[9]);
          if (null != closure_1_3) {
            tmp = { share_ticket: tmp9 };
            const obj = { share_ticket: tmp9 };
          }
          const acceptRemixResult = acceptRemix(mintRemixTicket(id, tmp), id, closure_1_1);
          closure_8 = acceptRemixResult.catch(() => "rejected");
        }
        return closure_8;
      }
      let v0 = 0;
      await value;
      if (1 === tmp3) {
        if (arg0 === 1) {
          let c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          v0 = value;
          if (null == v0) {
            const obj7 = { ok: false, message: message2, kept: false };
            c3 = 3;
            const obj8 = { value: obj7, done: true };
            return obj8;
          } else if (true !== v0.remix_accepted) {
            c2 = 2;
            c3 = 1;
            const obj9 = { value: acceptOnOlderServer(v0.id), done: false };
            return obj9;
          }
        }
      } else if (2 === tmp3) {
        if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj10 = { value, done: true };
          return obj10;
        } else {
          let closure_1 = value;
          if ("unreachable" === closure_1) {
            c8 = null;
            c10 = false;
            const obj11 = { ok: false, message, kept: true };
            c3 = 3;
            const obj12 = { value: obj11, done: true };
            return obj12;
          } else if ("rejected" === closure_1) {
            if (closure_129_5 != null) {
              tmp34();
            }
            const tmp9 = closure_1_5;
            closure_1_5(v0.id);
            const obj4 = v0(c2[11]);
            c2 = 3;
            c3 = 1;
            const obj13 = {
              value: deleteProjectResult.catch(() => {

                    }),
              done: false
            };
            deleteProjectResult = obj4.deleteProject(v0.id);
            return obj13;
          }
        }
      } else if (arg0 === 1) {
        c3 = 3;
        throw value;
      } else if (arg0 === 2) {
        c3 = 3;
        const obj14 = { value, done: true };
        return obj14;
      } else {
        value = { ok: false, message, kept: false };
        c3 = 3;
        const obj15 = { value, done: true };
        return obj15;
      }
      const obj16 = { ok: true, projectId: v0.id, guildId };
      return obj16;
    });
    return obj(...arguments);
  };
  let tmp = _require;
  const intl = require("intl").intl;
  const stringResult = intl.string(copy(4381).Cn8H0Y);
  let c6 = stringResult;
  map = stringResult;
  let c8 = null;
  let c9 = null;
  let c10 = false;
  let c11 = false;
  let tmp4 = null;
  if (null != guildId) {
    let tmp5 = onReserved;
    const guild = onReserved.getGuild(guildId);
    let tmp7 = null;
    if (null != guild) {
      let tmpResult = tmp(7736);
      tmp7 = null;
      if (tmpResult.canStartConjureProject(guild, "ConjureRemix")) {
        tmp7 = guildId;
      }
    }
    tmp4 = tmp7;
  }
  closure_12 = tmp4;
  const tmpResult3 = tmp(10819);
  nonce = tmpResult3.createNonce();
  let result = map.set(nonce, (projectId, ws_ticket) => {
    map.delete(nonce);
    c9 = projectId;
    set.add(projectId);
    const obj = ConjureWorkerTickets;
    const result = obj.rememberCreatedProjectTicket(projectId, ws_ticket);
    let closure_0 = projectId;
    const obj2 = Dispatcher;
    const obj3 = { type: "CONJURE_REMIX_STARTING_SET", projectId, starting: true };
    obj2.dispatch(obj3);
    const timerId = setTimeout(() => {
      const obj = copy(closure_2_2[5]);
      const obj2 = { type: "CONJURE_REMIX_STARTING_SET", projectId: id, starting: false };
      return obj.dispatch(obj2);
    }, 30000);
    metroRequire(projectId);
    if (onReserved != null) {
      tmp7(projectId, guildId);
    }
  });
  value = { name, remix_source_project_id: id.id, remix_share_ticket: shareTicket, remix_copy: copy, nonce };
  const createRemix = tmp(7813).createRemix;
  tmp(7813);
  if (null != tmp4) {
    let obj2 = { guild_id: tmp4 };
    obj3 = obj2;
  } else {
    obj3 = {};
  }
  const merged = Object.assign(obj3);
  const remix = createRemix(value);
  promise = remix.then((id) => {
    map.delete(nonce);
    set.delete(id.id);
    if (null != id.remix_preview) {
      let obj = ConjureActionCreators;
      obj.applyRemixPreview(id.id, id.remix_preview);
      const tmp6 = c11;
      if (!tmp6) {
        let tmp7;
        if (dependencyMap != null) {
          tmp7 = dependencyMap(id);
        }
        closure_5 = tmp7;
      }
    }
    if (null == c9) {
      id = id.id;
      let obj2 = Dispatcher;
      const obj3 = { type: "CONJURE_REMIX_STARTING_SET", projectId: id, starting: true };
      obj2.dispatch(obj3);
      const _setTimeout = setTimeout;
      const timerId = setTimeout(() => {
        const obj = copy(closure_2_2[5]);
        const obj2 = { type: "CONJURE_REMIX_STARTING_SET", projectId: id, starting: false };
        return obj.dispatch(obj2);
      }, 30000);
    }
    metroRequire(id.id);
    return id;
  }, (reason) => {
    let tmp3 = reason instanceof ConjureCreateErrors.ConjureCreateError;
    if (tmp3) {
      tmp3 = "project_limit" === reason.reason;
    }
    if (tmp3) {
      const tmpResult = ConjureCreateErrors;
      const conjureCreateErrorMessage = tmpResult.getConjureCreateErrorMessage(reason);
    }
    map.delete(nonce);
    if (null != c9) {
      set.delete(c9);
      hasOwnProperty(c9);
    }
    return null;
  });
  let obj4 = {
    guildId,
    name,
    copy,
    open() {
      return obj(...arguments);
    },
    abandon() {
      const tmp = c10 || c11;
      if (!tmp) {
        c11 = true;
        promise.then((id) => {
          if (closure_1_5 != null) {
            tmp();
          }
          if (null != id) {
            closure_5(id.id);
          }
        });
      }
    }
  };
  return obj4;
}
({ closeConnection: hasOwnProperty, ensureConnection: metroRequire } = ConjureConnectionStore);
let map = new Map();
const set = new Set();
const subscription = Dispatcher.subscribe("CONJURE_PROJECT_CREATE_PROGRESS", (nonce) => {
  let projectId;
  let wsTicket;
  ({ projectId, wsTicket } = nonce);
  const value = map.get(nonce.nonce);
  if (value != null) {
    value(projectId, wsTicket);
  }
});
let result = size.fileFinishedImporting("modules/conjure/remix/ConjureRemix.tsx");

export function isValidCopyName(str) {
  return str.trim().length >= ConjureProjectTypes.MIN_PROJECT_NAME_LENGTH;
}
export function conjureCopyChangesType(install_scope, id) {
  return "guild" === install_scope.install_scope !== (null != id);
}
export const CONJURE_REMIX_STARTING_MAX_MS = 30000;
export function isConjureRemixCreating(projectId) {
  return set.has(projectId);
}
export function createConjureRemix(project, arg1, shareTicket) {
  let closure_0 = project;
  let closure_1 = arg1;
  let closure_2 = shareTicket;
  let obj = function _confirm() {
    obj = _asyncToGenerator(async (arg0, value, arg2) => {
      let c1;
      let c2;
      let closure_0 = arg0;
      closure_1 = value;
      let closure_2 = arg2;
      if (c8 === 2) {
        c8 = 3;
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
        let c6;
        let copy;
        try {
          let onReserved;
          let name;
          c8 = 2;
          if (0 === c7) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              c1 = undefined;
              c2 = undefined;
              ({ name: c1, copy: c2 } = closure_1);
              onReserved = closure_2;
              name = undefined;
              copy = undefined;
              value = undefined;
              c7 = 1;
              c8 = 1;
              return { value: "format", done: null };
            }
          } else if (1 === c7) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              const tmp58 = c4;
              if (tmp58) {
                c8 = 3;
                return { value: null, done: true };
              } else {
                c4 = true;
                name = c1.trim();
                copy = true === c2;
                c6 = 1;
                let guildId;
                if (onReserved != null) {
                  guildId = onReserved.guildId;
                }
                const tmp23 = guildId === closure_0 && onReserved.name === name && onReserved.copy === copy;
                if (!tmp23) {
                  const obj3 = onReserved;
                  if (onReserved != null) {
                    obj3.abandon();
                  }
                  const obj6 = { name, copy };
                  const obj7 = { preloadPreview, shareTicket, onReserved };
                  onReserved = closure_1_9(closure_132_0, closure_0, obj6, obj7);
                }
                c7 = 3;
                c8 = 1;
                const obj8 = { value: onReserved.open(), done: false };
                return obj8;
              }
            }
          } else if (2 === c7) {
            c6 = 0;
            c4 = false;
            throw copy;
          } else if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 0;
            c4 = false;
            c8 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } else {
            const kept = value.ok || value.kept;
            if (!kept) {
              onReserved = null;
            }
            c6 = 0;
            c4 = false;
            c8 = 3;
            obj = { value, done: true };
            return obj;
          }
        } catch (tmp50) {
          copy = tmp50;
          if (0 === c6) {
            c8 = 3;
            throw tmp50;
          } else {
            c7 = 2;
          }
        }
      }
    });
    return obj(...arguments);
  };
  let c3 = null;
  let c4 = false;
  obj = {
    confirm(arg0, arg1, arg2) {
      return obj(...arguments);
    },
    dismiss() {
      let abandonResult;
      obj = c3;
      if (c3 != null) {
        abandonResult = obj.abandon();
      }
      return abandonResult;
    }
  };
  return obj;
}
