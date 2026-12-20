// Module ID: 19297
// Function ID: 19298
// Name: ConjureAppBuildRequest
// Dependencies: [32, 19, 5423, 7827, 1113, 4381, 19298, 504, 19299, 19293, 10827, 10860, 2]
// Exports: appBuildRequestPreviewNote, appBuildRequestPublishLabel, appBuildRequestPublishWarning, appBuildRequestSeeMessageLabel, appBuildRequestSentToast, appBuildRequestSubmitLabel, appBuildRequestTitle, useConjureAppBuildRequestForm

// Module 19297 (ConjureAppBuildRequest)
import intl3 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import ConjureProjectStore2 from "ConjureProjectStore" /* 5423 */;
import createNonce from "createNonce" /* 10827 */;
import conjureSendToProject from "conjureSendToProject" /* 10860 */;
import useConjureProjectPickerOptionsDefault from "useConjureProjectPickerOptions" /* 19298 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7827 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, content, dependencyMap, importDefault, set;

let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const canPublishProject = ConjureProjectStore2.canPublishProject;
let result = size.fileFinishedImporting("modules/conjure/app_build_request/ConjureAppBuildRequest.tsx");

export const CONJURE_APP_BUILD_PROMPT_MAX_LENGTH = 4000;
export const CONJURE_APP_BUILD_MAX_TARGETS = 10;
export function appBuildRequestSentToast(arr) {
  let mapped;
  const intl = intl3.intl;
  const formatToPlainString = intl.formatToPlainString;
  const obj = { names: mapped.join(", ") };
  const RZO35O = _modDef4381.RZO35O;
  mapped = arr.map((name) => name.name);
  return formatToPlainString(RZO35O, obj);
}
export function appBuildRequestTitle(targets, summary) {
  let formatToPlainStringResult;
  if (1 === targets.length) {
    const intl2 = intl3.intl;
    const obj2 = { name: targets[0].name };
    formatToPlainStringResult = intl2.formatToPlainString(_modDef4381["7QrosO"], obj2);
  } else {
    formatToPlainStringResult = summary;
    if (targets.length > 1) {
      const intl = intl3.intl;
      const obj = { count: targets.length };
      formatToPlainStringResult = intl.formatToPlainString(_modDef4381["xFr/Q+"], obj);
    }
  }
  return formatToPlainStringResult;
}
export function appBuildRequestSubmitLabel(targets) {
  let stringResult;
  if (targets.length > 0) {
    const intl2 = intl3.intl;
    stringResult = intl2.string(_modDef4381.huArw2);
  } else {
    const intl = intl3.intl;
    stringResult = intl.string(_modDef4381.gG4j6o);
  }
  return stringResult;
}
export function appBuildRequestPublishLabel(driftTargets) {
  let formatToPlainStringResult;
  if (1 === driftTargets.length) {
    const intl2 = intl3.intl;
    const obj = { name: driftTargets[0].name };
    formatToPlainStringResult = intl2.formatToPlainString(_modDef4381.lOHlck, obj);
  } else {
    const intl = intl3.intl;
    formatToPlainStringResult = intl.string(_modDef4381["6rbn4J"]);
  }
  return formatToPlainStringResult;
}
export function appBuildRequestPublishWarning(driftTargets) {
  let formatToPlainStringResult;
  if (1 === driftTargets.length) {
    const intl2 = intl3.intl;
    const obj = { name: driftTargets[0].name };
    formatToPlainStringResult = intl2.formatToPlainString(_modDef4381.am3RPD, obj);
  } else {
    const intl = intl3.intl;
    formatToPlainStringResult = intl.string(_modDef4381.PpgWc1);
  }
  return formatToPlainStringResult;
}
export function appBuildRequestSeeMessageLabel(targets) {
  let hGUZMk;
  const intl = intl3.intl;
  const string = intl.string;
  if (1 === targets.length) {
    hGUZMk = _modDef4381.Yj0oT9;
  } else {
    hGUZMk = _modDef4381.hGUZMk;
  }
  return string(hGUZMk);
}
export function appBuildRequestPreviewNote(targets) {
  let formatToPlainStringResult;
  if (1 === targets.length) {
    const intl2 = intl3.intl;
    const obj = { name: targets[0].name };
    formatToPlainStringResult = intl2.formatToPlainString(_modDef4381["6HM3q+"], obj);
  } else {
    formatToPlainStringResult = null;
    if (targets.length > 1) {
      const intl = intl3.intl;
      formatToPlainStringResult = intl.string(_modDef4381["8uZLia"]);
    }
  }
  return formatToPlainStringResult;
}
export function useConjureAppBuildRequestForm(projectId, request, canSend, onDismiss, onSent) {
  let closure_11;
  let closure_12;
  let closure_4;
  let closure_6;
  let closure_8;
  let first;
  let first1;
  let first2;
  let first3;
  let first4;
  let str;
  let tmp10;
  let tmp7;
  _require = projectId;
  importDefault = request;
  let tmp = canSend;
  dependencyMap = onDismiss;
  _slicedToArray = onSent;
  let tmp2 = useConjureProjectPickerOptionsDefault(projectId);
  react = tmp2;
  let obj = react;
  [first, closure_6] = react.useState(null);
  [first1, closure_8] = react.useState([]);
  [str, tmp7] = react.useState(request.prompt);
  [first2, tmp10] = react.useState(true);
  [first3, closure_11] = react.useState(false);
  [first4, closure_12] = react.useState(false);
  const useRef = react.useRef;
  map = new Map();
  let closure_13 = useRef(map);
  let closure_14 = react.useRef(false);
  const ref = react.useRef(false);
  let items = [tmp2, first1];
  const memo = react.useMemo(() => closure_4.filter((item) => {
    let closure_0 = item;
    return !first1.some((target) => target.target.projectId === projectId.projectId);
  }), items);
  let items1 = [request];
  const memo1 = react.useMemo(() => {
    let project_ids;
    if (null != request.project_ids) {
      project_ids = tmp.project_ids;
    } else if (null != request.project_id) {
      const items = [request.project_id];
      project_ids = items;
    } else {
      project_ids = [];
    }
    return project_ids;
  }, items1);
  const items2 = [first, memo1, memo];
  const memo2 = react.useMemo(() => {
    const found = memo.filter((projectId) => {
      let obj = first;
      if (first == null) {
        obj = memo1;
      }
      return obj.includes(projectId.projectId);
    });
    return found.map((projectId) => projectId.projectId);
  }, items2);
  const items3 = [memo, memo2];
  const memo3 = react.useMemo(() => memo.filter((projectId) => memo2.includes(projectId.projectId)), items3);
  let obj2 = require("get initialized");
  const items4 = [first];
  const items5 = [memo3];
  const stateFromStoresObject = obj2.useStateFromStoresObject(items4, () => Object.fromEntries(memo3.map((projectId) => {
    const items = [projectId.projectId, ];
    project = project.getProject(projectId.projectId);
    if (project == null) {
      project = null;
    }
    items[1] = project;
    return items;
  })), items5);
  let obj3 = require("get initialized");
  const items6 = [first1];
  const items7 = [memo3];
  const stateFromStoresObject1 = obj3.useStateFromStoresObject(items6, () => {
    let publishStatus;
    return Object.fromEntries(memo3.map((projectId) => {
      const items = [projectId.projectId, publishStatus.getPublishStatus(projectId.projectId)];
      return items;
    }));
  }, items7);
  const items8 = [request.live_project_ids];
  const memo4 = react.useMemo(() => {
    let live_project_ids = request.live_project_ids;
    const _Set = Set;
    if (live_project_ids == null) {
      live_project_ids = [];
    }
    const _Set1 = new _Set(live_project_ids);
    return _Set1;
  }, items8);
  const items9 = [request.drift_project_ids];
  const memo5 = react.useMemo(() => {
    let drift_project_ids = request.drift_project_ids;
    const _Set = Set;
    if (drift_project_ids == null) {
      drift_project_ids = [];
    }
    const _Set1 = new _Set(drift_project_ids);
    return _Set1;
  }, items9);
  const items10 = [memo4, onSent, stateFromStoresObject, stateFromStoresObject1, memo3];
  const memo6 = react.useMemo(() => {
    let items;
    if (null != onSent) {
      items = [];
    } else {
      items = memo3.filter((projectId) => {
        if (null != stateFromStoresObject[projectId.projectId]) {
          if (closure_6(stateFromStoresObject[projectId.projectId])) {
            let publishState;
            if (stateFromStoresObject1[projectId.projectId] != null) {
              publishState = tmp4.publishState;
            }
            const hasItem = set.has(projectId.projectId) || "live_current" === publishState || "live_outdated" === publishState;
            return hasItem;
          }
        }
        return false;
      });
    }
    return items;
  }, items10);
  const items11 = [memo5, memo6, stateFromStoresObject1];
  const memo7 = react.useMemo(() => memo6.filter((projectId) => {
    let hasItem = set.has(projectId.projectId);
    if (!hasItem) {
      let publishState;
      if (stateFromStoresObject1[projectId.projectId] != null) {
        publishState = tmp3.publishState;
      }
      hasItem = "live_outdated" === publishState;
    }
    return hasItem;
  }), items11);
  const tmp24 = memo6.length > 0;
  const callback = react.useCallback((arr) => {
    closure_6(arr.slice(0, 10));
  }, []);
  const trimmed = str.trim();
  if (canSend) {
    tmp = !first3;
  }
  if (tmp) {
    let tmp27;
    if (memo3.length > 0) {
      tmp27 = "" !== trimmed;
    } else {
      tmp27 = first1.length > 0;
    }
    tmp = tmp27;
  }
  let closure_27 = tmp;
  const items12 = [memo7, onSent, projectId, first2, memo6];
  const callback1 = obj.useCallback(function(arr) {
    let tmp;
    function sentMessage(arr) {
      let _prompt;
      let target;
      map = new Map();
      const iter = arr[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        ({ target, prompt: _prompt } = nextResult);
        set = map.set;
        let items1 = map.get(_prompt);
        if (items1 == null) {
          items1 = [];
        }
        let items = [];
        items[HermesBuiltin.arraySpread(items, items1, 0)] = target;
        let result = set(_prompt, items);
        continue;
      }
      arr = Array.from(map, (arg0) => {
        let arr;
        let tmp;
        [tmp, arr] = arg0;
        const mapped = arr.map((name) => {
          const intl = closure_1_0(closure_1_2[4]).intl;
          const obj = { name: name.name, projectId: name.projectId };
          return intl.formatToPlainString(closure_1_1(closure_1_2[5]).tcDZw9, obj);
        });
        const targets = mapped.join(", ");
        let intl = set(closure_1_2[4]).intl;
        return "" + intl.formatToPlainString(closure_1_1(closure_1_2[5]).jZlNst, { targets }) + "\n\n" + tmp;
      });
      return arr.join("\n\n");
    }
    if (!ref.current) {
      let tmp2 = arr;
      tmp.current = true;
      let tmp3 = closure_11;
      let tmp4 = closure_11(true);
      if (null != closure_3) {
        tmp5(arr.map((target) => target.target));
      } else {
        let obj;
        const _Set = Set;
        const self = this;
        const self2 = this;
        set = new Set(memo7.map((projectId) => projectId.projectId));
        const _Set2 = Set;
        const found = memo6.filter((projectId) => {
          const tmp = first2 || !set.has(projectId.projectId);
          return tmp;
        });
        const self3 = this;
        const self4 = this;
        const set1 = new Set(found.map((projectId) => projectId.projectId));
        let num = 0;
        const startConjureAppBuildProgress = projectId(onDismiss[8]).startConjureAppBuildProgress;
        const obj2 = { publishAfterUpdate: set1.size > 0 };
        projectId(onDismiss[8]);
        let mapped = arr.map((target) => target.target);
        const tmp21 = projectId;
        const tmp22 = onDismiss;
        if (set1.size > 0) {
          obj = { publishProjectIds: set1 };
          const obj3 = { publishProjectIds: set1 };
        } else {
          obj = {};
        }
        const merged = Object.assign(obj);
        let result = startConjureAppBuildProgress(tmp24, mapped, obj2);
        const tmp21Result = tmp21(tmp22[9]);
        tmp21Result.sendConjureCardReply(set, sentMessage(arr));
      }
    }
  }, items12);
  const items13 = [tmp, callback1, first1, projectId, memo3, trimmed];
  const items14 = [callback1, first1, onDismiss, first3];
  const callback2 = obj.useCallback(() => {
    let args;
    let ref2;
    let tmp = closure_27;
    if (tmp) {
      let arr = memo3;
      if (0 !== memo3.length) {
        closure_11(true);
        closure_12(false);
        const project = first.getProject(projectId);
        let name;
        const tmp10 = trimmed;
        if (project != null) {
          name = project.name;
        }
        if (name == null) {
          name = tmp9;
        }
        const intl = projectId(onDismiss[4]).intl;
        let obj = { name, projectId: tmp9 };
        const _HermesInternal = HermesInternal;
        projectId = "" + tmp10 + "\n\n" + intl.formatToPlainString(request(onDismiss[5]).ScoZLp, obj);
        const allSettledResult = Promise.allSettled(arr.map((projectId) => {
          let obj2;
          const current = ref.current;
          let value = current.get(projectId.projectId);
          content = undefined;
          const tmp = ref;
          if (value != null) {
            content = value.content;
          }
          if (content !== content) {
            const obj = { content, nonce: obj2.createNonce() };
            const current2 = tmp.current;
            obj2 = createNonce;
            const result = current2.set(projectId.projectId, obj);
            value = obj;
          }
          const obj3 = conjureSendToProject;
          return obj3.sendConjureMessageToProject(projectId.projectId, content, value.nonce);
        }));
        allSettledResult.then((result) => {
          let _prompt;
          let closure_0 = result;
          const found = closure_19.filter((item, index) => "fulfilled" === content[index].status);
          const items = [...closure_7, ...found.map((target) => ({ target, prompt: _prompt }))];
          const arr = closure_19;
          if (found.length !== closure_19.length) {
            if (!ref2.current) {
              closure_8(items);
              const found1 = arr.filter((item) => !found.includes(item));
              closure_6(found1.map((projectId) => projectId.projectId));
              closure_11(false);
              closure_12(true);
            }
          }
          if (items.length > 0) {
            closure_28(items);
          }
        });
      } else {
        callback1(first1);
      }
    }
  }, items13);
  const obj4 = {
    projects: memo,
    targets: memo3,
    targetProjects: stateFromStoresObject,
    targetIds: memo2,
    setTargetIds: callback,
    prompt: str,
    setPrompt: tmp7,
    canPublishTargets: tmp24,
    driftTargets: memo7,
    publishAfterUpdate: first2,
    setPublishAfterUpdate: tmp10,
    sending: first3,
    failed: first4,
    canSubmit: tmp,
    submit: callback2,
    dismiss: obj.useCallback(() => {
      closure_14.current = true;
      let tmp2 = first1.length > 0;
      const tmp = first1;
      if (tmp2) {
        tmp2 = !first3;
      }
      if (tmp2) {
        callback1(tmp);
      }
      onDismiss();
    }, items14)
  };
  return obj4;
}
