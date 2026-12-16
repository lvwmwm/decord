// Module ID: 18894
// Function ID: 18895
// Name: CUJSurveyCardHooks
// Dependencies: [32, 5, 19, 8102, 504, 18895, 8098, 18018, 1245, 2]
// Exports: useCUJSurveyCardController, useCUJSurveyCardDelivery

// Module 18894 (CUJSurveyCardHooks)
import QualtricsActionCreators from "QualtricsActionCreators" /* 8098 */;
import SurveyActionCreators from "SurveyActionCreators" /* 18018 */;
import CUJSurveyCardUtils from "CUJSurveyCardUtils" /* 18895 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import QualtricsStore from "QualtricsStore" /* 8102 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c4, c5, closure_2, key;

const result = size.fileFinishedImporting("modules/qualtrics/CUJSurveyCardHooks.tsx");

export function useCUJSurveyCardDelivery(survey) {
  _require = survey;
  let obj = function _markSeen() {
    obj = _asyncToGenerator(async (arg0, value) => {
      let closure_0;
      let closure_1;
      let obj3;
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj4 = { value, done: true };
          return obj4;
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
              const obj5 = { value, done: true };
              return obj5;
            } else {
              key = tmp4;
              c3 = 1;
              c4 = 2;
              c5 = 1;
              const obj6 = { value: obj3.surveySeen(key.key), done: false };
              obj3 = key(closure_2[7]);
              return obj6;
            }
          } else {
            if (1 === c4) {
              c3 = 0;
              key = closure_2;
              const obj2 = tmp(closure_2[8]);
              obj2.captureException(key);
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              c3 = 0;
            }
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp16) {
          closure_2 = tmp16;
          if (0 === c3) {
            c5 = 3;
            throw tmp16;
          } else {
            c4 = 1;
          }
        }
      }
    });
    return obj(...arguments);
  };
  obj = require("get initialized");
  const items = [QualtricsStore];
  const items1 = [survey.id];
  const stateFromStores = obj.useStateFromStores(items, () => QualtricsStore.getSurvey(survey.id), items1);
  const items2 = [stateFromStores];
  const items3 = [stateFromStores, survey.id];
  const memo = react.useMemo(() => {
    let cUJSurveyCardTemplate = null;
    if (null != stateFromStores) {
      obj = CUJSurveyCardUtils;
      cUJSurveyCardTemplate = obj.getCUJSurveyCardTemplate(tmp);
    }
    return cUJSurveyCardTemplate;
  }, items2);
  const effect = react.useEffect(() => {
    if (null == stateFromStores) {
      obj = QualtricsActionCreators;
      const surveyDetails = obj.fetchSurveyDetails(survey.id);
    }
  }, items3);
  let obj2 = {
    template: memo,
    markSeen() {
      return obj(...arguments);
    },
    close() {
      obj = SurveyActionCreators;
      obj.surveyHide(survey.key, true);
    }
  };
  return obj2;
}
export function useCUJSurveyCardController(surveyId, template) {
  let first2;
  let rating;
  let tmp2;
  let closure_0 = surveyId;
  let tmp = rating(first2.useState(false), 2);
  [tmp2, dependencyMap] = tmp;
  let tmp3 = rating(first2.useState(), 2);
  rating = tmp3[0];
  const tmp5 = tmp3[1];
  const tmp6 = rating(first2.useState(""), 2);
  const first1 = tmp6[0];
  const tmp8 = tmp6[1];
  const tmp9 = rating(first2.useState("idle"), 2);
  first2 = tmp9[0];
  let closure_6 = tmp9[1];
  const ref = first2.useRef(null);
  const ref2 = first2.useRef(null);
  const items = [surveyId];
  let closure_9 = first2.useCallback((current) => {
    function persist() {
      return obj(...arguments);
    }
    let closure_0 = current;
    let obj = function _persist() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let obj2;
        if (c4 === 2) {
          c4 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj3 = { value, done: true };
            return obj3;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          let c2;
          try {
            let closure_0;
            c4 = 2;
            if (0 === c3) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                let closure_1 = tmp;
                closure_0 = undefined;
                c2 = 1;
                c3 = 2;
                c4 = 1;
                const obj5 = { value: obj2.submitSurveyResponse(closure_0, current), done: false };
                obj2 = current(closure_2_2[6]);
                return obj5;
              }
            } else {
              if (1 === c3) {
                c2 = 0;
                closure_1_6("unknown_error");
              } else if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c2 = 0;
                c4 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                closure_0 = value;
                const obj6 = /^R_[a-zA-Z0-9]+$/;
                if (obj6.test(closure_0.responseId)) {
                  closure_1_6("complete");
                } else if (true === closure_0.retryable) {
                  closure_1_7.current = null;
                  closure_1_6("retryable_error");
                } else {
                  closure_1_6("unknown_error");
                }
                c2 = 0;
              }
              c4 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp24) {
            if (0 === c2) {
              c4 = 3;
              throw tmp24;
            } else {
              c3 = 1;
            }
          }
        }
      });
      return obj(...arguments);
    };
    const tmp = ref;
    if (null != ref.current) {
      return tmp.current;
    } else {
      closure_8.current = current;
      const tmp3 = closure_6;
      const tmp4 = closure_6("submitting");
      tmp.current = persist();
      return tmp.current;
    }
  }, items);
  let obj = {
    isTextStep: tmp2,
    rating,
    setRating: tmp5,
    text: first1,
    setText: tmp8,
    canGoNext: null != rating,
    submission: first2,
    next() {
      if (null != first) {
        dependencyMap(true);
      }
    },
    submit() {
      if (null != first) {
        let obj;
        const tmp2 = closure_9;
        const tmp3 = first1;
        if ("" !== first1.trim()) {
          const obj2 = {};
          obj2[template.ratingId] = first;
          obj2[template.textId] = tmp3;
          obj = obj2;
        } else {
          obj = {};
          obj[template.ratingId] = first;
        }
        tmp2(obj);
      }
    },
    skip() {
      if (null != first) {
        const obj = {};
        obj[template.ratingId] = tmp;
        closure_9(obj);
      }
    },
    retry() {
      const tmp = "retryable_error" === first2 && null != ref2.current;
      if (tmp) {
        closure_9(ref2.current);
      }
    },
    saveRatingOnClose() {
      let tmp2 = null != first;
      const tmp = first;
      if (tmp2) {
        tmp2 = "idle" === first2;
      }
      if (tmp2) {
        const obj = {};
        obj[template.ratingId] = tmp;
        closure_9(obj);
      }
    }
  };
  return obj;
}
