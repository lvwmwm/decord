// Module ID: 11154
// Function ID: 11155
// Name: useConjureAppLauncherSetting
// Dependencies: [32, 19, 5552, 8005, 11155, 504, 11057, 11157, 11159, 2]
// Exports: default

// Module 11154 (useConjureAppLauncherSetting)
import conjureViewPlacement from "conjureViewPlacement" /* 11157 */;
import ConjureViewsActionCreators from "ConjureViewsActionCreators" /* 11159 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjurePublishStatusStore_mod from "ConjurePublishStatusStore" /* 8005 */;
import ConjurePendingViewPlacementStore from "ConjurePendingViewPlacementStore" /* 11155 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let _slicedToArray = _slicedToArray_mod;
let ConjurePublishStatusStore = ConjurePublishStatusStore_mod;
let result = size.fileFinishedImporting("modules/conjure/settings/useConjureAppLauncherSetting.tsx");

export default function useConjureAppLauncherSetting(arg0) {
  let closure_0;
  let closure_8;
  let memo;
  let personal;
  let stateFromStores1;
  let tmp12;
  let tmp17;
  let views1;
  _require = arg0;
  let tmp = _require;
  let tmp2 = stateFromStores1;
  let obj = require("get initialized");
  const items = [views1];
  const items1 = [arg0];
  const stateFromStores = obj.useStateFromStores(items, () => {
    const project = ConjureProjectStore.getProject(closure_0);
    let install_scope;
    if (project != null) {
      install_scope = project.install_scope;
    }
    return install_scope;
  }, items1);
  let obj2 = require("get initialized");
  const items2 = [ConjurePublishStatusStore];
  const items3 = [arg0];
  stateFromStores1 = obj2.useStateFromStores(items2, () => ConjurePublishStatusStore.getPublishStatus(closure_0), items3);
  let obj3 = require("get initialized");
  const items4 = [memo];
  const items5 = [arg0];
  const stateFromStores2 = obj3.useStateFromStores(items4, () => ConjurePendingViewPlacementStore.getPending(closure_0), items5);
  _slicedToArray = tmp6;
  let views;
  if (stateFromStores1 != null) {
    views = stateFromStores1.views;
  }
  if (views == null) {
    views = null;
  }
  views1 = undefined;
  if (views != null) {
    views1 = views.views;
  }
  if (views1 == null) {
    views1 = null;
  }
  let isConjureLiveResult = null != stateFromStores1;
  if (isConjureLiveResult) {
    const tmpResult = tmp(tmp2[6]);
    isConjureLiveResult = tmpResult.isConjureLive(stateFromStores1.publishState);
  }
  ConjurePublishStatusStore = isConjureLiveResult;
  const items6 = [isConjureLiveResult, tmp6, stateFromStores1, views];
  memo = views.useMemo(() => {
    if (null != views) {
      if (null != stateFromStores1) {
        const obj2 = { personal, live: ConjurePublishStatusStore, buildAppChannels: tmp2.previewAppChannels };
        const obj = conjureViewPlacement;
        const result = obj.initialConjureViewPlacement(tmp, obj2);
        let result1 = result;
        const tmp3 = require;
        if (!personal) {
          const tmp3Result = tmp3(11157);
          result1 = tmp3Result.withConjureNewViewChannels(result, tmp);
        }
        return result1;
      }
    }
    return null;
  }, items6);
  const tmp11 = "user" !== stateFromStores && null != memo && null != views1 && views1.length > 0 && memo.appChannels.length > 0;
  if (null != stateFromStores2) {
    tmp12 = null != stateFromStores2.activity || null != stateFromStores2.voiceChannel;
    const tmp15 = null != stateFromStores2.activity || null != stateFromStores2.voiceChannel;
  } else {
    if (isConjureLiveResult) {
      if (null != views) {
        tmp12 = null != views.mounts.activity || null != views.mounts.voiceChannel;
        const tmp14 = null != views.mounts.activity || null != views.mounts.voiceChannel;
      }
    }
    tmp12 = null != memo;
    if (tmp12) {
      tmp12 = null != memo.activity || null != memo.voiceChannel;
      const tmp13 = null != memo.activity || null != memo.voiceChannel;
    }
  }
  let closure_7 = tmp12;
  [tmp17, closure_8] = _slicedToArray(obj5.useState(undefined), 2);
  let tmp18 = tmp17;
  const tmp16 = _slicedToArray(obj5.useState(undefined), 2);
  if (tmp17 == null) {
    tmp18 = tmp12;
  }
  let closure_9 = tmp18;
  let closure_10 = tmp19;
  const items7 = [tmp12];
  const items8 = [tmp18, tmp11 && undefined !== tmp17 && tmp17 !== tmp12, memo, arg0, views1];
  const callback = obj5.useCallback((arg0) => {
    let tmp2;
    const tmp = closure_8;
    if (arg0 !== closure_7) {
      tmp2 = arg0;
    }
    return tmp(tmp2);
  }, items7);
  let obj4 = {
    available: tmp11,
    checked: tmp18,
    hasEdit: tmp19,
    onChange: callback,
    submit: obj5.useCallback(() => {
      const tmp = closure_10;
      if (tmp) {
        if (null != memo) {
          if (null != views1) {
            let tmp4;
            const obj4 = { activity: null, voiceChannel: null };
            if (closure_9) {
              const obj = conjureViewPlacement;
              obj4.activity = obj.conjureViewForSurface("activity", memo, views1);
              const obj2 = conjureViewPlacement;
              obj4.voiceChannel = obj2.conjureViewForSurface("voice_channel", memo, views1);
              tmp4 = obj4;
            } else {
              tmp4 = obj4;
            }
            const obj3 = ConjureViewsActionCreators;
            const result = obj3.setConjurePendingViewPlacement(closure_0, tmp4);
            closure_8(undefined);
          }
        }
      }
    }, items8)
  };
  return obj4;
};
