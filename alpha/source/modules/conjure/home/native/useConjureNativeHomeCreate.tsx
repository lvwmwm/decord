// Module ID: 19894
// Function ID: 19895
// Name: useConjureNativeHomeCreate
// Dependencies: [32, 19, 1509, 19538, 19541, 19540, 2]
// Exports: default

// Module 19894 (useConjureNativeHomeCreate)
import conjurePendingNativeCreate from "conjurePendingNativeCreate" /* 19538 */;
import ConjureHomeTypes from "ConjureHomeTypes" /* 19540 */;
import ConjureChatActionCreators from "ConjureChatActionCreators" /* 19541 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let navigation;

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
  let obj = guildId(modelSettings[2]);
  navigation = obj.useNavigation();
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
  const items1 = [flag, navigation];
  const callback = onResetComposer.useCallback(() => {
    if (ref.current) {
      const tmp = flag;
      if (tmp) {
        if (navigation.isFocused()) {
          const obj = conjurePendingNativeCreate;
          const result = obj.peekRestoredNativeHomeDraft();
          let tmp7 = null != result;
          const tmp3 = require;
          if (tmp7) {
            const current = ref6.current;
            let currentResult;
            if (current != null) {
              currentResult = current(result.prompt, result.files, result.onlyIfEmpty);
            }
            tmp7 = currentResult;
          }
          if (tmp7) {
            const tmp3Result = tmp3(19538);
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
  const items2 = [navigation, callback1, callback];
  const effect1 = onResetComposer.useEffect(() => {
    let focused;
    callback();
    const obj = guildId(modelSettings[3]);
    let closure_0 = obj.subscribePendingNativeCreates(callback);
    let closure_1 = navigation.addListener("transitionEnd", () => {
      const current = ref.current && !focused.isFocused();
      if (current) {
        callback1();
      }
    });
    let closure_2 = navigation.addListener("focus", () => {
      if (ref.current) {
        callback1();
      }
      callback();
    });
    return () => {
      closure_0();
      closure_1();
      closure_2();
    };
  }, items2);
  const obj2 = {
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
  return obj2;
};
