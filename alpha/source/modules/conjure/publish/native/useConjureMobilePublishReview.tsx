// Module ID: 19421
// Function ID: 19422
// Name: useConjureMobilePublishReview
// Dependencies: [5, 32, 19, 19422, 10957, 6018, 19426, 19427, 2]
// Exports: default

// Module 19421 (useConjureMobilePublishReview)
import useConjurePublishReviewDefault from "useConjurePublishReview" /* 19422 */;
import requestConjureAppIconDefault from "requestConjureAppIcon" /* 19426 */;
import requestConjureAppCoverDefault from "requestConjureAppCover" /* 19427 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import size from "module_2" /* 2 */;

let c1, c2, c3, closure_2, closure_3, dependencyMap, importDefault, text;

let react = react_mod;
const result = size.fileFinishedImporting("modules/conjure/publish/native/useConjureMobilePublishReview.tsx");

export default function useConjureMobilePublishReview(arg0, guildId, arg2, placesViewsAsFirstPublish) {
  let closure_5;
  let identity;
  let tmp10;
  let closure_0 = arg0;
  importDefault = guildId;
  dependencyMap = arg2;
  const open = placesViewsAsFirstPublish.open;
  const close = placesViewsAsFirstPublish.close;
  let closure_7;
  let closure_8;
  function saveEdits(arg0) {
    return obj(...arguments);
  }
  let obj = function _saveEdits() {
    let ref;
    obj = _asyncToGenerator(async (text) => {
      let c5 = 0;
      let c6 = 0;
      let c4 = 0;
      return (async (arg0, value) => {
        if (c6 === 2) {
          c6 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            return { value, done: true };
          } else {
            return { value: "JSON", done: "+95" };
          }
        } else {
          try {
            c6 = 2;
            if (0 === c5) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c6 = 3;
                return { value, done: true };
              } else {
                closure_2 = tmp;
                closure_1 = tmp4;
                text = undefined;
                if (ref.current) {
                  c6 = 3;
                  return { value: false, done: true };
                } else {
                  closure_2_6(null);
                  ref.current = true;
                  c4 = 2;
                  c5 = 3;
                  c6 = 1;
                  const obj6 = { publishing: tmp43 };
                  const obj7 = { value: closure_2_5.save(obj6), done: false };
                  return obj7;
                }
              }
            } else if (1 === c5) {
              c4 = 0;
              closure_130_7.current = false;
              throw closure_3;
            } else if (2 === c5) {
              c4 = 1;
              closure_1 = closure_3;
              const obj3 = text(closure_2[4]);
              text = obj3.conjurePublishSaveErrorMessage(closure_1);
              if (closure_130_8.current) {
                closure_130_6(text);
              } else {
                const obj8 = { text, variant: "critical" };
                const obj4 = closure_1(closure_2[5]);
                obj4.open("CONJURE_PUBLISH_SHEET_ERROR", obj8);
              }
              c4 = 0;
              closure_130_7.current = false;
              c6 = 3;
              return { value: false, done: true };
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              closure_130_7.current = false;
              c6 = 3;
              return { value, done: true };
            } else {
              c4 = 0;
              closure_130_7.current = false;
              c6 = 3;
              return { value, done: true };
            }
          } catch (tmp36) {
            closure_3 = tmp36;
            if (0 === c4) {
              c6 = 3;
              throw tmp36;
            } else if (1 === tmp38) {
              c5 = 1;
            } else {
              c5 = 2;
            }
          }
        }
      })();
    });
    return obj(...arguments);
  };
  function handleConjureImage(arg0) {
    return obj(...arguments);
  }
  obj = function _handleConjureImage() {
    obj = _asyncToGenerator(async (arg0, value) => {
      closure_0 = arg0;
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
          return { value: "JSON", done: "+95" };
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
              closure_2 = tmp4;
              let closure_1 = tmp;
              c3 = 1;
              c4 = 1;
              const obj4 = { value: saveEdits(false), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            const current = value && closure_130_8.current;
            if (current) {
              closure_130_4();
              closure_0(closure_130_0.id);
            }
            c4 = 3;
            return { value: "JSON", done: "+95" };
          }
        } catch (tmp16) {
          c4 = 3;
          throw tmp16;
        }
      }
    });
    return obj(...arguments);
  };
  obj = function _handlePublish() {
    obj = _asyncToGenerator(async (arg0, value) => {
      if (c2 === 2) {
        c2 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          c2 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c2 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              c1 = 1;
              c2 = 1;
              const obj4 = { value: saveEdits(true), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            const current = value && closure_128_8.current;
            if (current) {
              closure_128_4();
              const run = closure_128_1.run;
              obj = tmp3(c2[3]);
              run(closure_128_2, obj.conjurePublishReviewRequest(closure_128_5));
            }
            c2 = 3;
            return { value: "JSON", done: "+95" };
          }
        } catch (tmp16) {
          c2 = 3;
          throw tmp16;
        }
      }
    });
    return obj(...arguments);
  };
  const tmp = useConjurePublishReviewDefault(arg0, guildId.guildId, { placesViewsAsFirstPublish: placesViewsAsFirstPublish.placesViewsAsFirstPublish });
  react = tmp;
  obj = react;
  const tmp2 = close(react.useState(null), 2);
  let closure_6 = tmp2[1];
  const items = [, , , , ];
  ({ name: arr[0], identity } = tmp);
  let iconURL;
  const first = tmp2[0];
  const useEffect = react.useEffect;
  if (identity != null) {
    iconURL = identity.iconURL;
  }
  items[1] = iconURL;
  const identity2 = tmp.identity;
  let description;
  if (identity2 != null) {
    description = identity2.description;
  }
  items[2] = description;
  const identity3 = tmp.identity;
  let coverURL;
  if (identity3 != null) {
    coverURL = identity3.coverURL;
  }
  items[3] = coverURL;
  let value;
  if (tmp.remix != null) {
    value = iter.value;
  }
  items[4] = value;
  const effect = useEffect(() => {
    closure_6(null);
  }, items);
  closure_7 = obj.useRef(false);
  closure_8 = obj.useRef(open);
  const items1 = [open];
  const layoutEffect = obj.useLayoutEffect(() => {
    closure_8.current = open;
    return () => {
      closure_1_8.current = false;
    };
  }, items1);
  let obj2 = {
    review: tmp,
    saveError: first,
    disabled: tmp10,
    handlePublish() {
      return obj(...arguments);
    },
    onConjureIcon() {
      return handleConjureImage(requestConjureAppIconDefault);
    },
    onConjureCover() {
      return handleConjureImage(requestConjureAppCoverDefault);
    }
  };
  tmp10 = guildId.disabled || null != tmp.nameError;
  if (!tmp10) {
    const placement = tmp.placement;
    let blocked;
    if (placement != null) {
      blocked = placement.blocked;
    }
    tmp10 = true === blocked;
  }
  return obj2;
};
