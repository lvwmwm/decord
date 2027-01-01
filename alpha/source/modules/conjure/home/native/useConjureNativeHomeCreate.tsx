// Module ID: 11394
// Function ID: 11395
// Name: useConjureNativeHomeCreate
// Dependencies: [32, 19, 1510, 11395, 11398, 11397, 2]
// Exports: default

// Module 11394 (useConjureNativeHomeCreate)
import conjurePendingNativeCreate from "conjurePendingNativeCreate" /* 11395 */;
import ConjureHomeTypes from "ConjureHomeTypes" /* 11397 */;
import ConjureChatActionCreators from "ConjureChatActionCreators" /* 11398 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/conjure/home/native/useConjureNativeHomeCreate.tsx");

export default function useConjureNativeHomeCreate(guildId) {
  let _undefined;
  let c8;
  let items3;
  let tmp4;
  guildId = guildId.guildId;
  let modelSettings = guildId.modelSettings;
  if (modelSettings === undefined) {
    modelSettings = null;
  }
  const composePrompt = guildId.composePrompt;
  const onCreated = guildId.onCreated;
  const onResetComposer = guildId.onResetComposer;
  const onRestoreComposer = guildId.onRestoreComposer;
  let flag = guildId.composerReady;
  if (flag === undefined) {
    flag = true;
  }
  c8 = undefined;
  const context = onCreated.useContext(guildId(modelSettings[2]).NavigationContext);
  let tmp3 = composePrompt(onCreated.useState(false), 2);
  [tmp4, c8] = tmp3;
  const ref = onCreated.useRef(false);
  const ref2 = onCreated.useRef(false);
  const ref3 = onCreated.useRef(false);
  const ref4 = onCreated.useRef(null);
  const ref5 = onCreated.useRef(onResetComposer);
  const ref6 = onCreated.useRef(onRestoreComposer);
  const items = [onResetComposer, onRestoreComposer];
  const layoutEffect = onCreated.useLayoutEffect(() => {
    ref5.current = onResetComposer;
    ref6.current = onRestoreComposer;
  }, items);
  const items1 = [flag, context];
  const callback = onCreated.useCallback(() => {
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
            const tmp3Result = tmp3(11395);
            const result1 = tmp3Result.clearRestoredNativeHomeDraft(result);
          }
        }
      }
    }
  }, items1);
  const callback1 = onCreated.useCallback(() => {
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
  const effect = onCreated.useEffect(() => {
    ref.current = true;
    return () => {
      closure_1_9.current = false;
      if (null != ref.current) {
        const _clearTimeout = clearTimeout;
        clearTimeout(ref.current);
        ref.current = null;
      }
    };
  }, []);
  const items2 = [context, callback1, callback];
  const effect1 = onCreated.useEffect(() => {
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
    handleSend: onCreated.useCallback((str, files) => {
      if (ref2.current) {
        return Promise.resolve(false);
      } else {
        ref2.current = true;
        _undefined(true);
        const obj = ConjureChatActionCreators;
        obj.setComposerDraft(ConjureHomeTypes.CONJURE_HOME_DRAFT_KEY, "");
        const trimmed = str.trim();
        const startPendingNativeCreate = conjurePendingNativeCreate.startPendingNativeCreate;
        conjurePendingNativeCreate;
        const tmp3 = _undefined;
        if (null != composePrompt) {
          const tmp13 = composePrompt(trimmed);
        }
        if (ref.current) {
          ref3.current = true;
          onCreated(tmp15);
          const _setTimeout = setTimeout;
          ref4.current = setTimeout(callback1, 8000);
        } else {
          ref2.current = false;
          tmp3(false);
        }
        return Promise.resolve(false);
      }
    }, items3)
  };
  items3 = [guildId, modelSettings, composePrompt, onCreated, callback1];
  return obj;
};
