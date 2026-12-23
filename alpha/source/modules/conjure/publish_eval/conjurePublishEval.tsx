// Module ID: 11072
// Function ID: 11073
// Name: conjurePublishEval
// Dependencies: [32, 5, 19, 5260, 1392, 7975, 5550, 7995, 11073, 11074, 1071, 11075, 504, 11076, 11077, 572, 4497, 1114, 11078, 2]
// Exports: conjurePublishEvalDimensionLabel, conjurePublishEvalScoreLabel, dismissConjurePublishEval, getPendingConjurePublishEval, requestConjurePublishEval, useActiveConjurePublishEval, useConjurePublishEvalForm, usePendingConjurePublishEval, useVisibleConjurePublishEval

// Module 11072 (conjurePublishEval)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1114 */;
import _modDef4497 from "module_4497" /* 4497 */;
import ConjurePublishEvalTypes from "ConjurePublishEvalTypes" /* 11075 */;
import conjurePublishEvalVisit2 from "conjurePublishEvalVisit" /* 11077 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import react_mod from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5260 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureChatStore from "ConjureChatStore" /* 7975 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5550 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7995 */;
import ConjurePublishEvalCooldownStore from "ConjurePublishEvalCooldownStore" /* 11073 */;
import ConjurePublishEvalStore from "ConjurePublishEvalStore" /* 11074 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c1, c3, c7, c8, guild, importDefault, project, publishStatus;

function useConjurePublishEvalSoak(projectId, arg1) {
  let stateFromStores;
  let closure_0 = projectId;
  const tmp = stateFromStores;
  const tmp2 = dependencyMap;
  let items = [ConjurePublishEvalStore, UserStore];
  const items1 = [projectId];
  obj = stateFromStores(504);
  stateFromStores = obj.useStateFromStores(items, () => {
    pending = pending.getPending();
    let projectId;
    if (pending != null) {
      projectId = pending.projectId;
    }
    let tmp3 = null;
    if (projectId === closure_0) {
      const userId = pending.userId;
      currentUser = currentUser.getCurrentUser();
      let id;
      if (currentUser != null) {
        id = currentUser.id;
      }
      tmp3 = null;
      if (userId === id) {
        tmp3 = pending;
      }
    }
    return tmp3;
  }, items1);
  let result = null;
  if (null != stateFromStores) {
    const tmpResult = tmp(11075);
    result = tmpResult.conjurePublishEvalShowAt(stateFromStores, arg1);
  }
  importDefault = result;
  const items2 = [stateFromStores, result];
  const memo = react.useMemo(() => {
    if (null != stateFromStores) {
      let tmp3;
      if (null != importDefault) {
        const items = [tmp2 - tmp.createdAt, ConjurePublishEvalTypes.CONJURE_PUBLISH_EVAL_EXPIRY_MS];
        tmp3 = items;
      }
      return tmp3;
    }
    tmp3 = closure_14;
  }, items2);
  let createdAt;
  const useConjureTipClock = tmp(11076).useConjureTipClock;
  tmp(11076);
  if (stateFromStores != null) {
    createdAt = stateFromStores.createdAt;
  }
  if (createdAt == null) {
    createdAt = null;
  }
  const conjureTipClock = useConjureTipClock(createdAt, memo);
  if (null != stateFromStores) {
    if (null != result) {
      let obj2;
      const tmpResult4 = tmp(11075);
      if (!tmpResult4.isConjurePublishEvalExpired(stateFromStores, conjureTipClock)) {
        obj2 = { active: stateFromStores, soaked: conjureTipClock >= result };
      }
      return obj2;
    }
  }
  obj2 = { active: null, soaked: false };
}
let obj = function _submitConjurePublishEval() {
  let constants;
  obj = _asyncToGenerator(async function(arg0, value, arg2) {
    let published_revision;
    let tmp25;
    let tmp31;
    let trimmed;
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    if (c8 === 2) {
      c8 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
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
        c8 = 2;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_6 = tmp2;
            let closure_5 = tmp;
            const tmp45 = closure_1;
            closure_1 = undefined;
            publishStatus = publishStatus.getPublishStatus(closure_0.projectId);
            let publishedRevision;
            const str5 = closure_2;
            if (publishStatus != null) {
              publishedRevision = publishStatus.publishedRevision;
            }
            const obj5 = { publish_turn_id: closure_0.publishTurnId, published_revision, is_internal_employee_only_guild: tmp31, quality: null, met_expectations: null, speed: null, feedback: trimmed.slice(0, tmp25(dependencyMap[11]).CONJURE_PUBLISH_EVAL_FEEDBACK_MAX_LENGTH) };
            published_revision = publishedRevision;
            const sendConjurePublishEval = require("conjurePublishEvalConnection").sendConjurePublishEval;
            const projectId = tmp44.projectId;
            tmp25 = _require;
            const tmp27 = require("conjurePublishEvalConnection");
            if (publishedRevision == null) {
              published_revision = null;
            }
            project = project.getProject(tmp44.projectId);
            tmp31 = null;
            if (null != project) {
              let tmp32 = "user" !== project.install_scope && null != project.guild_id;
              if (tmp32) {
                guild = guild.getGuild(project.guild_id);
                let hasItem;
                if (guild != null) {
                  const features = guild.features;
                  hasItem = features.has(constants.INTERNAL_EMPLOYEE_ONLY);
                }
                let c4 = hasItem;
                if (hasItem == null) {
                  c4 = null;
                }
                tmp32 = c4;
              }
              tmp31 = tmp32;
            }
            ({ quality: obj4.quality, metExpectations: obj4.met_expectations, speed: obj4.speed } = tmp45);
            trimmed = str5.trim();
            c7 = 1;
            c8 = 1;
            const obj6 = { value: sendConjurePublishEval(projectId, obj5), done: false };
            return obj6;
          }
        } else if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          closure_1 = value;
          if (!closure_1.ok) {
            if ("gone" !== closure_1.error) {
              if ("forbidden" !== closure_1.error) {
                const _Error = Error;
                const self = this;
                const self2 = this;
                const error = new Error(closure_1.error);
                throw error;
              }
            }
          }
          const obj13 = { type: "CONJURE_PUBLISH_EVAL_SUBMITTED", userId: closure_0.userId, projectId: closure_0.projectId, publishTurnId: closure_0.publishTurnId, stored: closure_1.ok };
          obj = closure_134_1(closure_134_2[15]);
          obj.dispatch(obj13);
          c8 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp38) {
        c8 = 3;
        throw tmp38;
      }
    }
  });
  return obj(...arguments);
};
let _asyncToGenerator = _asyncToGenerator_mod;
let react = react_mod;
const GuildFeatures = Constants.GuildFeatures;
let closure_14 = [];
let closure_16 = { quality: null, metExpectations: null, speed: null };
obj = { quality: _modDef4497["N94/JU"], metExpectations: _modDef4497["7mnit0"], speed: _modDef4497["J/xftE"] };
let result = size.fileFinishedImporting("modules/conjure/publish_eval/conjurePublishEval.tsx");

export function getPendingConjurePublishEval() {
  const pending = ConjurePublishEvalStore.getPending();
  let tmp2 = null;
  if (null != pending) {
    const userId = pending.userId;
    const currentUser = UserStore.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    tmp2 = null;
    if (userId === id) {
      const _Date = Date;
      tmp2 = null;
      obj = ConjurePublishEvalTypes;
      if (!obj.isConjurePublishEvalExpired(pending, Date.now())) {
        tmp2 = pending;
      }
    }
  }
  return tmp2;
}
export function usePendingConjurePublishEval(arg0) {
  let closure_0;
  _require = arg0;
  const items = [ConjurePublishEvalStore, UserStore];
  const items1 = [arg0];
  obj = require("get initialized");
  return obj.useStateFromStores(items, () => {
    pending = pending.getPending();
    let projectId;
    if (pending != null) {
      projectId = pending.projectId;
    }
    let tmp3 = null;
    if (projectId === closure_0) {
      const userId = pending.userId;
      currentUser = currentUser.getCurrentUser();
      let id;
      if (currentUser != null) {
        id = currentUser.id;
      }
      tmp3 = null;
      if (userId === id) {
        tmp3 = pending;
      }
    }
    return tmp3;
  }, items1);
}
export function useActiveConjurePublishEval(projectId) {
  return useConjurePublishEvalSoak(projectId, 0).active;
}
export function useVisibleConjurePublishEval(projectId, arg1, stateFromStores4, arg3) {
  _require = projectId;
  obj = require("conjurePublishEvalVisit");
  const conjurePublishEvalVisit = obj.useConjurePublishEvalVisit(projectId, arg1);
  let num;
  let tmp2 = useConjurePublishEvalSoak;
  if (conjurePublishEvalVisit != null) {
    num = conjurePublishEvalVisit.openedAt;
  }
  if (num == null) {
    num = 0;
  }
  const tmp2Result = tmp2(projectId, num);
  const active = tmp2Result.active;
  let tmp4 = null != active;
  const soaked = tmp2Result.soaked;
  if (tmp4) {
    let shownEvalId;
    if (conjurePublishEvalVisit != null) {
      shownEvalId = conjurePublishEvalVisit.shownEvalId;
    }
    tmp4 = shownEvalId === active.publishTurnId;
  }
  let tmp6 = null;
  if (null != conjurePublishEvalVisit) {
    tmp6 = null;
    if (soaked) {
      if (tmp4) {
        tmp6 = active;
      } else {
        tmp6 = null;
        if (!stateFromStores4) {
          tmp6 = null;
        }
      }
    }
  }
  let publishTurnId;
  if (tmp6 != null) {
    publishTurnId = tmp6.publishTurnId;
  }
  const items = [projectId, publishTurnId];
  const effect = react.useEffect(() => {
    let tmp2 = null != projectId;
    const tmp = projectId;
    if (tmp2) {
      tmp2 = null != publishTurnId;
    }
    if (tmp2) {
      obj = conjurePublishEvalVisit2;
      const result = obj.markConjurePublishEvalShown(tmp, publishTurnId);
    }
  }, items);
  return tmp6;
}
export function requestConjurePublishEval(projectId) {
  let id2;
  const currentUser = UserStore.getCurrentUser();
  let id1;
  if (currentUser != null) {
    id1 = currentUser.id;
  }
  if (null != id1) {
    const submittedAt = ConjurePublishEvalCooldownStore.getSubmittedAt(id1, projectId);
    if (null == submittedAt) {
      const _Date2 = Date;
      const timestamp = Date.now();
      obj = { userId: id1, projectId, publishTurnId: null, createdAt: null, showAfter: null };
      const dispatch = DispatcherDefault.dispatch;
      DispatcherDefault;
      const messages = ConjureChatStore.getMessages(projectId);
      let diff = messages.length - 1;
      if (0 <= diff) {
        while ("assistant" !== messages[diff].role) {
          diff = diff - 1;
          let obj2 = { type: "CONJURE_PUBLISH_EVAL_PENDING", pending: obj };
          obj.publishTurnId = id2;
          obj.createdAt = timestamp;
          obj.showAfter = timestamp + ConjurePublishEvalTypes.CONJURE_PUBLISH_EVAL_SOAK_MS;
          let dispatchResult = dispatch(obj2);
        }
        let id = tmp14.turn_id;
        if (id == null) {
          id = tmp14.id;
        }
        id2 = id;
      }
      id2 = undefined;
      if (messages[messages.length - 1] != null) {
        id2 = tmp16.id;
      }
      if (id2 == null) {
        id2 = projectId;
      }
    } else {
      const _Date = Date;
      const diff1 = Date.now() - submittedAt;
    }
  }
}
export function dismissConjurePublishEval(userId) {
  obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_PUBLISH_EVAL_DISMISSED", userId: userId.userId, projectId: userId.projectId, publishTurnId: userId.publishTurnId };
  obj.dispatch(obj2);
}
export function conjurePublishEvalDimensionLabel(dimension) {
  const intl = intl3.intl;
  return intl.string(obj[dimension]);
}
export function conjurePublishEvalScoreLabel(dimension, score) {
  let intl2;
  const intl = intl3.intl;
  const formatToPlainString = intl.formatToPlainString;
  obj = { score, dimension: intl2.string(obj[dimension]) };
  const fML8aJ = _modDef4497.fML8aJ;
  intl2 = intl3.intl;
  return formatToPlainString(fML8aJ, obj);
}
export function useConjurePublishEvalForm(pending) {
  let callback2;
  let closure_4;
  let closure_5;
  let first1;
  let metExpectations;
  let quality;
  let speed;
  let stringResult;
  let tmp2;
  _require = pending;
  obj = react;
  const tmp = first1(react.useState(closure_16), 2);
  [tmp2, importDefault] = tmp;
  const tmp3 = first1(react.useState(""), 2);
  const feedback = tmp3[0];
  const tmp5 = tmp3[1];
  const tmp6 = first1(react.useState(false), 2);
  first1 = tmp6[0];
  _asyncToGenerator = tmp6[1];
  const tmp8 = first1(react.useState(false), 2);
  react = tmp8[1];
  ({ quality, metExpectations, speed } = tmp2);
  let tmp10 = null;
  const first2 = tmp8[0];
  if (null != quality) {
    tmp10 = null;
    if (null != metExpectations) {
      tmp10 = null;
      if (null != speed) {
        let obj2 = { quality, metExpectations, speed };
        tmp10 = obj2;
      }
    }
  }
  obj2 = tmp10;
  const callback = obj.useCallback((arg0, arg1) => {
    let closure_0 = arg0;
    importDefault = arg1;
    importDefault((arg0) => {
      obj = {};
      const merged = Object.assign(arg0);
      obj[closure_0] = closure_1;
      return obj;
    });
  }, []);
  const items = [tmp10, feedback, pending, first1];
  const items1 = [pending];
  const callback1 = obj.useCallback(_asyncToGenerator(async (arg0, value) => {
    function submitConjurePublishEval() {
      return closure_1_18(...arguments);
    }
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      let c2;
      try {
        c3 = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_0 = tmp;
            if (null != obj2) {
              const tmp11 = first1;
              if (!tmp11) {
                closure_4(true);
                closure_5(false);
                c2 = 1;
                c1 = 2;
                c3 = 1;
                const obj4 = { value: submitConjurePublishEval(closure_0, tmp10, first), done: false };
                return obj4;
              }
            }
          }
        } else if (1 === tmp4) {
          c2 = 0;
          closure_128_5(true);
          closure_128_4(false);
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 0;
          c3 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          c2 = 0;
        }
        c3 = 3;
        return { value: "JSON", done: null };
      } catch (tmp18) {
        if (0 === c2) {
          c3 = 3;
          throw tmp18;
        } else {
          c1 = 1;
        }
      }
    }
  }), items);
  let obj3 = { dimensions: require("ConjurePublishEvalTypes").CONJURE_PUBLISH_EVAL_DIMENSIONS, scores: tmp2, setScore: callback, feedback, setFeedback: tmp5, canSubmit: null != tmp10 && !first1, submitting: first1, error: stringResult, submit: callback1, dismiss: callback2 };
  callback2 = obj.useCallback(() => {
    obj = DispatcherDefault;
    obj2 = { type: "CONJURE_PUBLISH_EVAL_DISMISSED", userId: pending.userId, projectId: pending.projectId, publishTurnId: pending.publishTurnId };
    obj.dispatch(obj2);
  }, items1);
  stringResult = null;
  const tmp14 = _require;
  if (first2) {
    const intl = tmp14(tmp15[17]).intl;
    stringResult = intl.string(require("module_4497").Nu6mEB);
  }
  return obj3;
}
