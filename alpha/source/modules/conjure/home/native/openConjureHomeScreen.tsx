// Module ID: 11047
// Function ID: 11048
// Name: openConjureHomeScreen
// Dependencies: [5979, 5256, 5544, 9927, 2027, 5835, 5791, 2]
// Exports: openConjureHomeScreenWhenReady

// Module 11047 (openConjureHomeScreen)
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2027 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import RootNavigationRef from "RootNavigationRef" /* 5544 */;
import ConjureGuildExperiment from "ConjureGuildExperiment" /* 5791 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import PostConnectionCallbackStore from "PostConnectionCallbackStore" /* 5979 */;
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9927 */;
import size from "module_2" /* 2 */;

function openConjureHomeScreen(projectId) {
  let index;
  let routes;
  let sum;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.focusComposer;
  if (flag === undefined) {
    flag = false;
  }
  const entryPoint = obj.entryPoint;
  const obj2 = RootNavigationRef;
  const rootNavigationRef = obj2.getRootNavigationRef();
  let result = null != rootNavigationRef && rootNavigationRef.isReady();
  if (result) {
    const tmpResult = ConjureMobileExperiment;
    result = tmpResult.isConjureMobileEnabled(openConjureHomeScreen_str);
  }
  if (result) {
    const tmpResult3 = KeyboardManagerUtils;
    const result1 = tmpResult3.dismissGlobalKeyboard();
    const obj6 = ActionSheetActionCreatorsDefault;
    obj6.hideAllActionSheets();
    if (null != projectId) {
      const tmpResult4 = RootNavigationRef;
      const rootNavigationRef1 = tmpResult4.getRootNavigationRef();
      let rootState;
      if (rootNavigationRef1 != null) {
        const getRootState = rootNavigationRef1.getRootState;
        if (getRootState != null) {
          rootState = getRootState();
        }
      }
      let found;
      if (rootState != null) {
        const routes1 = rootState.routes;
        found = routes1.find((name) => "main" === name.name);
      }
      let state;
      if (found != null) {
        state = found.state;
      }
      let tmp12;
      if (state != null) {
        ({ index, routes } = state);
        if (index == null) {
          index = 0;
        }
        tmp12 = routes[index];
      }
      let flag2 = false;
      if (null != tmp12) {
        flag2 = false;
        if ("channel" === tmp12.name) {
          const params = tmp12.params;
          let channelId;
          if (params != null) {
            channelId = params.channelId;
          }
          let tmp15 = channelId === StaticChannelRoute.CONJURE_PROJECT;
          if (tmp15) {
            let subRouteId;
            if (params != null) {
              subRouteId = params.subRouteId;
            }
            tmp15 = subRouteId === projectId;
          }
          flag2 = tmp15;
        }
      }
      if (flag2) {
        rootNavigationRef.navigate("main", undefined, { pop: true });
      }
    }
    const obj3 = { projectId, requestId: sum };
    sum = c6 + 1;
    c6 = sum;
    if (null == projectId) {
      let obj8;
      if (flag) {
        obj8 = { focusComposer: flag };
        const obj4 = { focusComposer: flag };
      }
      const merged = Object.assign(obj8);
      if (null != projectId) {
        let obj7;
        if (null != entryPoint) {
          obj7 = { entryPoint };
          const obj5 = { entryPoint };
        }
        const merged1 = Object.assign(obj7);
        tmp17("conjure", obj3, { pop: true });
      }
      obj7 = {};
    }
    obj8 = {};
  }
}
const addPostConnectionCallback = PostConnectionCallbackStore.addPostConnectionCallback;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const openConjureHomeScreen_str = "openConjureHomeScreen";
let c6 = 0;
let result = size.fileFinishedImporting("modules/conjure/home/native/openConjureHomeScreen.tsx");

export default openConjureHomeScreen;
export const CONJURE_HOME_LINK_WAIT_MS = 10000;
export function openConjureHomeScreenWhenReady(projectId) {
  let closure_2;
  const f134291 = () => {
    openConjureHomeScreen(projectId, { entryPoint: "deep_link" });
  };
  let closure_0 = projectId;
  let c1 = false;
  const timeout = setTimeout(() => {
    const tmp = c1;
    if (!tmp) {
      c1 = true;
      const _clearTimeout = clearTimeout;
      clearTimeout(closure_2);
      const obj = RootNavigationRef;
      const result = obj.runWhenRootNavigationReady(f134291);
    }
  }, 10000);
  let tmp = addPostConnectionCallback(() => {
    const tmp = c1;
    if (!tmp) {
      c1 = true;
      const _clearTimeout = clearTimeout;
      clearTimeout(closure_2);
      const obj = ConjureGuildExperiment;
      const result = obj.hasConjureGuildWithoutExposure(openConjureHomeScreen_str);
      if (result) {
        const obj2 = RootNavigationRef;
        const result1 = obj2.runWhenRootNavigationReady(f134291);
      }
    }
  });
}
