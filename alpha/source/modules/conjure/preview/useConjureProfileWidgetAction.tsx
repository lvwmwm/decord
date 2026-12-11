// Module ID: 19202
// Function ID: 19203
// Name: useConjureProfileWidgetAction
// Dependencies: [19, 7847, 502, 7817, 5425, 13888, 504, 5426, 5361, 7857, 7851, 2]
// Exports: default

// Module 19202 (useConjureProfileWidgetAction)
import utils_FunctionUtils from "utils/FunctionUtils" /* 5361 */;
import UserActionCreators from "UserActionCreators" /* 7857 */;
import react from "react" /* 19 */;
import UserProfileStore from "UserProfileStore" /* 7847 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ConjureLastIntegrationStatusStore from "ConjureLastIntegrationStatusStore" /* 7817 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5425 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

const result = size.fileFinishedImporting("modules/conjure/preview/useConjureProfileWidgetAction.tsx");

export default function useConjureProfileWidgetAction(install_scope, arg1) {
  let closure_2;
  let id;
  let stateFromStores;
  _require = install_scope;
  let tmp = dependencyMap;
  let tmp2 = stateFromStores(13888)(install_scope);
  let obj = require("get initialized");
  const items = [AuthenticationStore];
  stateFromStores = obj.useStateFromStores(items, () => id.getId());
  let tmp5 = arg1;
  if (tmp5) {
    let tmp6 = "guild" === install_scope.install_scope || install_scope.owner_user_id === stateFromStores;
    tmp5 = tmp6;
  }
  let tmp7 = tmp2;
  if (tmp7) {
    const supported_surfaces = install_scope.supported_surfaces;
    let hasItem;
    if (supported_surfaces != null) {
      hasItem = supported_surfaces.includes(tmp3(5426).ConjureSupportedSurface.PROFILE_WIDGET);
    }
    tmp7 = true === hasItem;
  }
  const items1 = [ConjureProjectStore, ConjureLastIntegrationStatusStore];
  const items2 = [, ];
  ({ id: arr3[0], install_scope: arr3[1] } = install_scope);
  let tmp11 = tmp5;
  const tmp3Result = require("get initialized");
  const stateFromStores1 = tmp3Result.useStateFromStores(items1, () => {
    let tmp2 = "user" === install_scope.install_scope;
    if (tmp2) {
      let integrationStatus = ConjureProjectStore.getIntegrationStatus(tmp.id);
      if (integrationStatus == null) {
        integrationStatus = ConjureLastIntegrationStatusStore.getIntegrationStatus(tmp.id);
      }
      let prop;
      if (integrationStatus != null) {
        prop = integrationStatus.owner_authorization_revoked;
      }
      tmp2 = true === prop;
    }
    return tmp2;
  }, items2);
  if (tmp5) {
    tmp11 = tmp7;
  }
  if (tmp11) {
    tmp11 = !stateFromStores1;
  }
  dependencyMap = tmp11;
  const items3 = [tmp11, stateFromStores];
  const effect = react.useEffect(() => {
    const tmp = closure_2;
    if (tmp) {
      const ignoreErrors = utils_FunctionUtils.ignoreErrors;
      utils_FunctionUtils;
      const obj = UserActionCreators;
      ignoreErrors(obj.fetchProfile(stateFromStores));
    }
  }, items3);
  const items4 = [UserProfileStore];
  const items5 = [tmp11, stateFromStores, install_scope.application_id];
  const tmp3Result2 = require("get initialized");
  const stateFromStores2 = tmp3Result2.useStateFromStores(items4, () => {
    const tmp = closure_2;
    if (tmp) {
      const userProfile = UserProfileStore.getUserProfile(stateFromStores);
      let tmp6 = null;
      if (null != userProfile) {
        let tmp7 = null == userProfile.fetchError;
        if (tmp7) {
          let widgets = userProfile.widgets;
          if (widgets == null) {
            widgets = [];
          }
          tmp7 = !widgets.some((item) => {
            const obj = closure_0(closure_2[10]);
            return obj.isApplicationWidgetWithId(item, closure_1_0.application_id);
          });
        }
        tmp6 = tmp7;
      }
      return tmp6;
    } else {
      return false;
    }
  }, items5);
  let tmp14 = null;
  if (arg1) {
    let str2;
    if (!tmp5) {
      let tmp15 = null;
      if (tmp2) {
        tmp15 = null;
        if (null != stateFromStores2) {
          let str3 = "open";
          if (stateFromStores2) {
            str3 = "add";
          }
          tmp15 = str3;
        }
      }
      str2 = tmp15;
    } else {
      str2 = "publish_first";
    }
    tmp14 = str2;
  }
  return tmp14;
};
