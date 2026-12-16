// Module ID: 19641
// Function ID: 19642
// Name: useConjureNativeHomeCreate
// Dependencies: [32, 5, 19, 7877, 19582, 19621, 19642, 19643, 6022, 2]
// Exports: default

// Module 19641 (useConjureNativeHomeCreate)
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import react_mod from "react" /* 19 */;
import ConjureChatStore from "ConjureChatStore" /* 7877 */;
import size from "module_2" /* 2 */;

let describeConjurePromptCreateFailure, ref, ref2, text;

let obj = function _uploadPickedFiles() {
  obj = _asyncToGenerator(async (arg0, arg1) => {
    let c3;
    let c4;
    let closure_0;
    let closure_2;
    let closure_1 = arg1;
    await Promise.all(closure_1.map((item) => {
      obj = closure_2_0(closure_2_2[4]);
      return obj.uploadConjurePickedFile(closure_1_0, item);
    }));
    return arg1.map(function(errorText) {
      if ("errorText" in errorText) {
        const _Error = Error;
        const self = this;
        const self2 = this;
        const error = new Error(errorText.errorText);
        throw error;
      } else {
        return errorText;
      }
    });
  });
  return obj(...arguments);
};
let _slicedToArray = _slicedToArray_mod;
let _asyncToGenerator = _asyncToGenerator_mod;
let react = react_mod;
const result = size.fileFinishedImporting("modules/conjure/home/native/useConjureNativeHomeCreate.tsx");

export default function useConjureNativeHomeCreate(guildId) {
  let c4;
  let closure_3;
  let closure_5;
  let first;
  let tmp5;
  guildId = guildId.guildId;
  let modelSettings = guildId.modelSettings;
  if (modelSettings === undefined) {
    modelSettings = null;
  }
  const onCreated = guildId.onCreated;
  _slicedToArray = undefined;
  _asyncToGenerator = undefined;
  react = undefined;
  [first, _slicedToArray] = react.useState(false);
  const tmp4 = _slicedToArray(react.useState(null), 2);
  [tmp5, c4] = tmp4;
  react = react.useRef(false);
  const effect = react.useEffect(() => {
    closure_5.current = true;
    return () => {
      closure_1_5.current = false;
    };
  }, []);
  let closure_6 = react.useRef(false);
  const useCallback = react.useCallback;
  let closure_0 = _asyncToGenerator(async (guildId, modelSettings) => {
    let closure_4;
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    return (async (arg0, value) => {
      let fn;
      function whenFirstPromptShown(value) {
        closure_0 = value;
        const promise = new Promise((fn) => {
          const f148243 = (role) => "user" === role.role;
          closure_0 = fn;
          function check() {
            const messages = ref2.getMessages(closure_0);
            obj = ref2;
            if (messages.some(f148243)) {
              obj.removeChangeListener(check);
              const _clearTimeout = clearTimeout;
              clearTimeout(timerId);
              closure_0();
            }
          }
          const timerId = setTimeout(function finish() {
            ref2.removeChangeListener(check);
            clearTimeout(timerId);
            fn();
          }, 10000);
          obj = closure_1_6;
          closure_1_6.addChangeListener(check);
          let messages = closure_1_6.getMessages(closure_0);
          if (messages.some(f148243)) {
            obj.removeChangeListener(check);
            let _clearTimeout = clearTimeout;
            clearTimeout(timerId);
            fn();
          }
        });
        return promise;
      }
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let closure_2;
          c7 = 2;
          if (0 === ref2) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              closure_2 = undefined;
              text = undefined;
              const str4 = guildId;
              if (ref2.current) {
                c7 = 3;
                return { value: false, done: true };
              } else {
                ref2.current = true;
                text(true);
                tmp77(null);
                const obj8 = guildId(onCreated[5]);
                obj8.setComposerDraft(guildId(onCreated[6]).CONJURE_HOME_DRAFT_KEY, "");
                ref = 2;
                const obj4 = { guildId, modelSettings, prompt: str4.trim(), upload: fn };
                fn = undefined;
                const tmp74 = closure_2_1(onCreated[7]);
                if (arr.length > 0) {
                  fn = (arg0) => {
                    function uploadPickedFiles() {
                      return closure_1_7(...arguments);
                    }
                    return uploadPickedFiles(arg0, closure_1_1);
                  };
                }
                ref2 = 3;
                c7 = 1;
                const obj7 = { value: tmp74(obj4), done: false };
                return obj7;
              }
            }
          } else if (1 === ref2) {
            ref = 0;
            ref2.current = false;
            text(false);
            throw tmp77;
          } else if (2 === ref2) {
            ref = 1;
            const obj5 = guildId(onCreated[5]);
            obj5.setComposerDraft(guildId(onCreated[6]).CONJURE_HOME_DRAFT_KEY, guildId);
            describeConjurePromptCreateFailure = guildId(onCreated[7]).describeConjurePromptCreateFailure;
            guildId(onCreated[7]);
            text = describeConjurePromptCreateFailure(tmp77);
            if (ref.current) {
              tmp77(text);
            } else {
              const obj9 = { text, variant: "critical" };
              const obj6 = closure_2_1(onCreated[8]);
              obj6.open("CONJURE_HOME_CREATE_FAILED", obj9);
            }
            ref = 0;
            ref2.current = false;
            text(false);
            c7 = 3;
            return { value: false, done: true };
          } else if (3 === ref2) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              ref = 0;
              ref2.current = false;
              text(false);
              c7 = 3;
              return { value, done: true };
            } else {
              closure_2 = value;
              ref2 = 4;
              c7 = 1;
              const obj11 = { value: whenFirstPromptShown(closure_2), done: false };
              return obj11;
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            ref = 0;
            ref2.current = false;
            text(false);
            c7 = 3;
            return { value, done: true };
          } else {
            if (ref.current) {
              describeConjurePromptCreateFailure(closure_2);
            }
            ref = 0;
            ref2.current = false;
            const current = ref.current;
            text(false);
            c7 = 3;
            obj = { value: current, done: true };
            return obj;
          }
        } catch (tmp77) {
          if (0 === ref) {
            c7 = 3;
            throw tmp77;
          } else if (1 === tmp79) {
            ref2 = 1;
          } else {
            ref2 = 2;
          }
        }
      }
    })();
  });
  const items = [guildId, modelSettings, onCreated];
  obj = {
    sending: first,
    createError: tmp5,
    handleSend: useCallback(function() {
      return closure_0(...arguments);
    }, items)
  };
  return obj;
};
