// Module ID: 19916
// Function ID: 19917
// Name: AccountLinkManager
// Dependencies: [32, 5, 7608, 19917, 1071, 1088, 1287, 7619, 2]
// Exports: claimIncentivizedAccountLinkingReward

// Module 19916 (AccountLinkManager)
import DurationsDefault from "Durations" /* 1088 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import AuthorizedAppsStore from "AuthorizedAppsStore" /* 7608 */;
import AccountLinkStore from "AccountLinkStore" /* 19917 */;
import Constants from "Constants" /* 1071 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7619 */;
import size from "module_2" /* 2 */;

let application_id, body, closure_1, closure_2;

let metroImportDefault;
let metroRequire;
let obj = function _claimIncentivizedAccountLinkingReward() {
  obj = _asyncToGenerator(async (application_id) => {
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    const iter = (async (arg0, value) => {
      let c0;
      let c1;
      let c2;
      let obj5;
      if (c6 === 2) {
        c6 = 3;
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
              application_id = undefined;
              c1 = undefined;
              c2 = undefined;
              ({ applicationId: c0, onSuccess: c1, onError: c2 } = closure_0);
              body = undefined;
              c5 = 1;
              c6 = 1;
              return { value: "format", done: null };
            }
          } else if (1 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              c4 = 1;
              const HTTP = closure_130_0(closure_130_1[6]).HTTP;
              const request = { url: closure_130_7.OAUTH2_ACCOUNT_LINKING_ACHIEVEMENT, body: obj5, rejectWithError: true };
              c5 = 3;
              c6 = 1;
              obj5 = { application_id };
              const obj6 = { value: HTTP.post(request), done: false };
              return obj6;
            }
          } else {
            if (2 === c5) {
              c4 = 0;
              let closure_4 = body;
              if (c2 != null) {
                tmp13(closure_4);
              }
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              c6 = 3;
              return { value, done: true };
            } else {
              body = value;
              body = body.body;
              let status;
              if (body != null) {
                status = body.status;
              }
              if ("already_awarded" === status) {
                c4 = 0;
                c6 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              } else {
                if (c1 != null) {
                  c1();
                }
                c4 = 0;
              }
            }
            c6 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp24) {
          body = tmp24;
          if (0 === c4) {
            c6 = 3;
            throw tmp24;
          } else {
            c5 = 2;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
({ AppStates: metroRequire, Endpoints: metroImportDefault } = Constants);
let closure_8 = 20 * DurationsDefault.Millis.MINUTE;
class AccountLinkManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    applyArgumentsResult.actions = {
      OAUTH2_TOKEN_CREATE(arg0) {
        return applyArgumentsResult.handleOAuth2TokenCreate(arg0);
      },
      USER_AUTHORIZED_APPS_UPDATE() {
        return applyArgumentsResult.handleAuthorizedAppsUpdate();
      },
      APP_STATE_UPDATE(arg0) {
        return applyArgumentsResult.handleAppStateUpdate(arg0);
      },
      ACCOUNT_LINK_AUTHORIZATION_COMPLETED(applicationId) {
        return applyArgumentsResult.handleAccountLinkAuthorizationCompleted(applicationId);
      }
    };
    return applyArgumentsResult;
  }
  evaluatePending() {
    let tmp7;
    let tmp8;
    const pendingAuthorizations = AccountLinkStore.getPendingAuthorizations();
    if (0 !== pendingAuthorizations.size) {
      const _Date = Date;
      const timestamp = Date.now();
      const tmp26 = pendingAuthorizations[Symbol.iterator]();
      while (tmp26 !== undefined) {
        let tmp6 = _slicedToArray(tmp3, 2);
        [tmp7, tmp8] = tmp6;
        let tmp9 = tmp8;
        if (timestamp - tmp8.startedAt > closure_8) {
          let result = AccountLinkStore.deletePendingAuthorization(tmp7);
          let accountLinkCallbacks2 = tmp9.accountLinkCallbacks;
          if (accountLinkCallbacks2 != null) {
            let onError = accountLinkCallbacks2.onError;
            if (onError != null) {
              let onErrorResult = onError("Account link authorization timed out");
            }
          }
        } else if (null != AuthorizedAppsStore.getNewestTokenForApplication(tmp7)) {
          let accountLinkCallbacks = tmp9.accountLinkCallbacks;
          if (accountLinkCallbacks != null) {
            let onSuccess = accountLinkCallbacks.onSuccess;
            if (onSuccess != null) {
              let onSuccessResult = onSuccess();
            }
          }
          let result1 = AccountLinkStore.deletePendingAuthorization(tmp7);
        }
        continue;
      }
    }
  }
  handleOAuth2TokenCreate(application) {
    const pendingAuthorizations = AccountLinkStore.getPendingAuthorizations();
    if (pendingAuthorizations.has(application.application.id)) {
      const self = this;
      this.evaluatePending();
    }
  }
  handleAuthorizedAppsUpdate() {
    this.evaluatePending();
  }
  handleAccountLinkAuthorizationCompleted(applicationId) {
    const pendingAuthorizations = AccountLinkStore.getPendingAuthorizations();
    if (pendingAuthorizations.has(applicationId.applicationId)) {
      const self = this;
      this.evaluatePending();
    }
  }
  handleAppStateUpdate(state) {
    if (state.state === metroRequire.ACTIVE) {
      const self = this;
      this.evaluatePending();
    }
  }
}
const prototype = AccountLinkManager.prototype;
AccountLinkManager.displayName = "AccountLinkManager";
const accountLinkManager = new AccountLinkManager();
let result = size.fileFinishedImporting("modules/application_account_linking/AccountLinkManager.tsx");

export default accountLinkManager;
export function claimIncentivizedAccountLinkingReward() {
  return obj(...arguments);
}
export { AccountLinkManager };
