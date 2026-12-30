// Module ID: 15139
// Function ID: 15140
// Name: useConjureNativeHomeCreate
// Dependencies: [32, 19, 1510, 15140, 15143, 15142, 2]
// Exports: default

// Module 15139 (useConjureNativeHomeCreate)
import conjurePendingNativeCreate from "conjurePendingNativeCreate" /* 15140 */;
import ConjureHomeTypes from "ConjureHomeTypes" /* 15142 */;
import ConjureChatActionCreators from "ConjureChatActionCreators" /* 15143 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/conjure/home/native/useConjureNativeHomeCreate.tsx");

export default function useConjureNativeHomeCreate(guildId) {
  let _undefined;
  let c7;
  let items3;
  let tmp4;
  guildId = guildId.guildId;
  let modelSettings = guildId.modelSettings;
  if (modelSettings === undefined) {
    modelSettings = null;
  }
  const onCreated = guildId.onCreated;
  const onResetComposer = guildId.onResetComposer;
  const onRestoreComposer = guildId.onRestoreComposer;
  let flag = guildId.composerReady;
  if (flag === undefined) {
    flag = true;
  }
  c7 = undefined;
  const context = onResetComposer.useContext(guildId(modelSettings[2]).NavigationContext);
  let tmp3 = onCreated(onResetComposer.useState(false), 2);
  [tmp4, c7] = tmp3;
  const ref = onResetComposer.useRef(false);
  const ref2 = onResetComposer.useRef(false);
  const ref3 = onResetComposer.useRef(false);
  const ref4 = onResetComposer.useRef(null);
  const ref5 = onResetComposer.useRef(onResetComposer);
  const ref6 = onResetComposer.useRef(onRestoreComposer);
  const items = [onResetComposer, onRestoreComposer];
  const layoutEffect = onResetComposer.useLayoutEffect(() => {
    ref5.current = onResetComposer;
    ref6.current = onRestoreComposer;
  }, items);
  const items1 = [flag, context];
  const callback = onResetComposer.useCallback(() => {
    if (ref.current) {
      const tmp = flag;
      if (tmp) {
        if (null == context) {
          const obj2 = conjurePendingNativeCreate;
          const result = obj2.peekRestoredNativeHomeDraft();
          let tmp6 = null != result;
          const tmp3 = require;
          if (tmp6) {
            const current = ref6.current;
            let currentResult;
            if (current != null) {
              currentResult = current(result.prompt, result.files, result.onlyIfEmpty);
            }
            tmp6 = currentResult;
          }
          if (tmp6) {
            const tmp3Result = tmp3(15140);
            const result1 = tmp3Result.clearRestoredNativeHomeDraft(result);
          }
        }
      }
    }
  }, items1);
  const callback1 = onResetComposer.useCallback(() => {
    if (ref3.current) {
      tmp.current = false;
      if (null != ref4.current) {
        const _clearTimeout = clearTimeout;
        clearTimeout(ref4.current);
        ref4.current = null;
      }
      ref2.current = false;
      if (ref.current) {
        _undefined(false);
        const current = ref5.current;
        if (current != null) {
          current();
        }
      }
    }
  }, []);
  const effect = onResetComposer.useEffect(() => {
    ref.current = true;
    return () => {
      closure_1_8.current = false;
      if (null != ref.current) {
        const _clearTimeout = clearTimeout;
        clearTimeout(ref.current);
        ref.current = null;
      }
    };
  }, []);
  const items2 = [context, callback1, callback];
  const effect1 = onResetComposer.useEffect(() => {
    let focused;
    callback();
    const obj = guildId(modelSettings[3]);
    let closure_0 = obj.subscribePendingNativeCreates(callback);
    let addListenerResult;
    if (context != null) {
      addListenerResult = obj2.addListener("transitionEnd", () => {
        const current = ref.current && !focused.isFocused();
        if (current) {
          callback1();
        }
      });
    }
    modelSettings = addListenerResult;
    let addListenerResult1;
    if (context != null) {
      addListenerResult1 = obj2.addListener("focus", () => {
        if (ref.current) {
          callback1();
        }
        callback();
      });
    }
    return () => {
      closure_0();
      if (addListenerResult != null) {
        addListenerResult();
      }
      if (addListenerResult1 != null) {
        addListenerResult1();
      }
    };
  }, items2);
  let obj = {
    sending: tmp4,
    handleSend: onResetComposer.useCallback((str, files) => {
      if (ref2.current) {
        return Promise.resolve(false);
      } else {
        ref2.current = true;
        _undefined(true);
        const obj = ConjureChatActionCreators;
        obj.setComposerDraft(ConjureHomeTypes.CONJURE_HOME_DRAFT_KEY, "");
        ({ guildId, modelSettings, prompt: str.trim(), files });
        const startPendingNativeCreate = conjurePendingNativeCreate.startPendingNativeCreate;
        conjurePendingNativeCreate;
        const tmp4 = _undefined;
        if (ref.current) {
          ref3.current = true;
          onCreated(tmp12);
          const _setTimeout = setTimeout;
          ref4.current = setTimeout(callback1, 8000);
        } else {
          ref2.current = false;
          tmp4(false);
        }
        return Promise.resolve(false);
      }
    }, items3)
  };
  items3 = [guildId, modelSettings, onCreated, callback1];
  return obj;
};
