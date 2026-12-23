// Module ID: 8194
// Function ID: 8195
// Name: RelationshipActionCreators
// Dependencies: [32, 5, 7641, 5340, 1392, 1071, 8195, 8184, 6831, 5832, 6802, 1114, 8196, 8197, 8198, 8199, 5764, 5777, 1289, 8200, 5598, 5405, 8190, 8189, 572, 2]

// Module 8194 (RelationshipActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import intl14 from "intl" /* 1114 */;
import HTTPUtils from "HTTPUtils" /* 1289 */;
import shared from "shared" /* 5405 */;
import UserUtilsDefault from "UserUtils" /* 5598 */;
import QualtricsActionCreatorsDefault from "QualtricsActionCreators" /* 5764 */;
import SurveyActionTypes from "SurveyActionTypes" /* 5777 */;
import AlertActionCreatorsDefault from "AlertActionCreators" /* 5832 */;
import openQuarantineModeInfoModalDefault from "openQuarantineModeInfoModal" /* 6802 */;
import ContextMenuActionCreators from "ContextMenuActionCreators" /* 6831 */;
import Constants2 from "Constants" /* 8184 */;
import SafetyToastsActionCreatorsDefault from "SafetyToastsActionCreators" /* 8189 */;
import SafetyToastsUtils from "SafetyToastsUtils" /* 8190 */;
import RelationshipConstants from "RelationshipConstants" /* 8195 */;
import ClaimAccountModalActionCreatorsAll from "ClaimAccountModalActionCreators" /* 8196 */;
import UserLimitedAccessUtils from "UserLimitedAccessUtils" /* 8197 */;
import FriendsUtils from "FriendsUtils" /* 8198 */;
import getRequestFailureMessageDefault from "getRequestFailureMessage" /* 8199 */;
import getSteamFriendRequestNoteDefault from "getSteamFriendRequestNote" /* 8200 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ConnectedAccountsStore from "ConnectedAccountsStore" /* 7641 */;
import RelationshipStore from "RelationshipStore" /* 5340 */;
import UserStore from "UserStore" /* 1392 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c5, dependencyMap, importAll, importDefault, note, obj;

let c10;
let c9;
let unpackModuleId;
function handleRelationshipAddError(error, SHOW_ALWAYS, userTag, type) {
  let body;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let status;
  ({ status, body } = error);
  if (429 === status) {
    if (SHOW_ALWAYS === obj.SHOW_ALWAYS) {
      let tmp25;
      let tmp26;
      obj2 = { title: null, body: null, confirmText: null };
      const intl13 = intl14.intl;
      const string2 = intl13.string;
      const t2 = intl14.t;
      if (type === unpackModuleId.BLOCKED) {
        obj2.title = string2(t2.Whhv4w);
        const intl11 = tmp35(1114).intl;
        obj2.body = intl11.string(intl14.t.GX91jv);
        const intl12 = tmp35(1114).intl;
        obj2.confirmText = intl12.string(intl14.t.BddRzS);
        tmp25 = tmp35;
        tmp26 = obj2;
      } else {
        obj2.title = string2(t2["3D5eox"]);
        const intl9 = tmp35(1114).intl;
        obj2.body = intl9.string(intl14.t.TuJriJ);
        const intl10 = tmp35(1114).intl;
        obj2.confirmText = intl10.string(intl14.t.DppXIx);
        tmp25 = tmp35;
        tmp26 = obj2;
      }
      const tmp25Result = tmp25(6831);
      tmp25Result.closeContextMenu();
      const obj9 = AlertActionCreatorsDefault;
      obj9.show(tmp26);
    }
  } else {
    if (403 === status) {
      if ((body && body.code) === constants.EMAIL_VERIFICATION_REQUIRED) {
        const obj3 = {
          title: intl6.string(intl14.t.Gqf33E),
          body: intl7.string(intl14.t.GHOBdx),
          confirmText: intl8.string(intl14.t.HbTSE6),
          onConfirm() {
                  obj = ClaimAccountModalActionCreatorsAll;
                  const result = obj.openClaimAccountModal();
                }
        };
        intl6 = intl14.intl;
        intl7 = intl14.intl;
        intl8 = intl14.intl;
        const obj6 = ContextMenuActionCreators;
        obj6.closeContextMenu();
        const obj7 = AlertActionCreatorsDefault;
        obj7.show(obj3);
      }
    }
    if ((body && body.code) === constants.USER_QUARANTINED) {
      const obj4 = ContextMenuActionCreators;
      obj4.closeContextMenu();
      openQuarantineModeInfoModalDefault();
    } else {
      const obj10 = UserLimitedAccessUtils;
      if (!obj10.isLimitedAccessErrorCode(status, body && body.code)) {
        if ((body && body.code) !== constants.RELATIONSHIP_INVALID_NO_CONFIRMATION) {
          if (SHOW_ALWAYS === obj.SHOW_ALWAYS) {
            let humanizeAbortCodeResult;
            let stringResult;
            let stringResult1;
            if (null != userTag) {
              let num = tmp;
              const humanizeAbortCode = FriendsUtils.humanizeAbortCode;
              FriendsUtils;
              if (!(body && body.code)) {
                num = 0;
              }
              humanizeAbortCodeResult = humanizeAbortCode(num, userTag);
            } else {
              const intl = tmp30(1114).intl;
              humanizeAbortCodeResult = intl.string(tmp30(1114).t.paDJBM);
            }
            if ((body && body.code) === constants.TOO_MANY_BLOCKED_USERS) {
              const intl3 = tmp30(1114).intl;
              stringResult = intl3.string(tmp30(1114).t.sIGo1i);
            } else {
              const intl2 = tmp30(1114).intl;
              stringResult = intl2.string(tmp30(1114).t.fEptJP);
            }
            let tmp9 = getRequestFailureMessageDefault(error);
            const tmp8 = importDefault;
            if (tmp9 == null) {
              if (type === unpackModuleId.BLOCKED) {
                humanizeAbortCodeResult = stringResult;
              }
              tmp9 = humanizeAbortCodeResult;
            }
            const intl4 = tmp30(1114).intl;
            const string = intl4.string;
            const t = tmp30(1114).t;
            if (type === unpackModuleId.BLOCKED) {
              stringResult1 = string(t.R0RpRX);
            } else {
              stringResult1 = string(t["6moJ8s"]);
            }
            obj = { title: stringResult1, body: tmp9, confirmText: intl5.string(intl14.t.BddRzS) };
            intl5 = tmp30(1114).intl;
            const tmp30Result2 = ContextMenuActionCreators;
            tmp30Result2.closeContextMenu();
            const tmp8Result = tmp8(5832);
            tmp8Result.show(obj);
          }
        }
      }
    }
  }
  throw error;
}
function fireFriendRequestSurveyAction(arg0) {
  if (arg0 === unpackModuleId.PENDING_INCOMING) {
    obj2 = QualtricsActionCreatorsDefault;
    obj2.fireSurveyAction(SurveyActionTypes.SurveyActionTypes.FRIEND_REQUEST_ACCEPTED);
  } else if (arg0 === tmp.NONE) {
    obj = QualtricsActionCreatorsDefault;
    obj.fireSurveyAction(SurveyActionTypes.SurveyActionTypes.FRIEND_REQUEST_SENT);
  }
}
({ Endpoints: c9, AbortCodes: c10, RelationshipTypes: unpackModuleId } = Constants);
const ClearFriendRequestFilters = RelationshipConstants.ClearFriendRequestFilters;
const SafetyToastType = Constants2.SafetyToastType;
const items = [, ];
({ SPAM: arr[0], IGNORED: arr[1] } = ClearFriendRequestFilters);
const RelationshipErrorUXConfig = { SHOW_ALWAYS: 0, [0]: "SHOW_ALWAYS", SHOW_ONLY_IF_ACTION_NEEDED: 1, [1]: "SHOW_ONLY_IF_ACTION_NEEDED" };
let obj2 = {
  sendRequest(arg0) {
    let context;
    let errorUxConfig;
    let require;
    ({ discordTag: require, context: importDefault, captchaPayload: importAll, note: dependencyMap, errorUxConfig } = arg0);
    if (errorUxConfig === undefined) {
      const tmp = obj;
      errorUxConfig = obj.SHOW_ALWAYS;
    }
    return (async (arg0, value) => {
      let NONE;
      let c3;
      let closure_2;
      let obj5;
      let obj6;
      let tmp37;
      let tmp38;
      let v1;
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          let postResult;
          let c1;
          c5 = 2;
          if (0 !== errorUxConfig) {
            if (1 === errorUxConfig) {
              note = 0;
              postResult = closure_129_4;
              handleRelationshipAddError(importAll, closure_129_4, closure_129_0);
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              note = 0;
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              c1 = value;
              fireFriendRequestSurveyAction(NONE);
              postResult = c1;
              note = 0;
              c5 = 3;
              obj = { value: postResult, done: true };
              return obj;
            }
          }
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_1 = tmp;
            NONE = undefined;
            c1 = undefined;
            [tmp37, tmp38] = errorUxConfig(_require.split("#"), 2);
            const tmp36 = errorUxConfig(_require.split("#"), 2);
            const findByTagResult = UserStore.findByTag(tmp37, tmp38);
            if (null != findByTagResult) {
              NONE = relationshipType.getRelationshipType(findByTagResult.id);
            } else {
              NONE = constants.NONE;
            }
            note = 1;
            const HTTP = postResult(note[18]).HTTP;
            const request = { url: closure_1_9.USER_RELATIONSHIPS(), body: obj6, context: importDefault, oldFormErrors: true, rejectWithError: obj5.rejectWithMigratedError() };
            const post = HTTP.post;
            obj6 = { username: tmp37, discriminator: parseInt(tmp38), note: dependencyMap };
            const _parseInt = parseInt;
            const merged = Object.assign(importAll);
            obj5 = postResult(note[18]);
            postResult = post(request);
            errorUxConfig = 2;
            c5 = 1;
            const obj7 = { value: postResult, done: false };
            return obj7;
          }
        } catch (tmp26) {
          importAll = tmp26;
          if (0 === note) {
            c5 = 3;
            throw tmp26;
          } else {
            errorUxConfig = 1;
          }
        }
      }
    })();
  },
  addRelationship(captchaPayload, arg1, SHOW_ONLY_IF_ACTION_NEEDED) {
    let closure_1;
    let closure_3;
    let confirmStrangerRequest;
    let context;
    let fromFriendSuggestion;
    let obj3;
    let steamAccountId;
    let tmp7Result;
    let type;
    let userId;
    ({ userId, context, type } = captchaPayload);
    captchaPayload = captchaPayload.captchaPayload;
    importDefault = arg1;
    let SHOW_ALWAYS = SHOW_ONLY_IF_ACTION_NEEDED;
    ({ fromFriendSuggestion, confirmStrangerRequest, steamAccountId } = captchaPayload);
    if (SHOW_ONLY_IF_ACTION_NEEDED === undefined) {
      SHOW_ALWAYS = obj.SHOW_ALWAYS;
    }
    dependencyMap = UserStore.getUser(userId);
    const relationshipType = RelationshipStore.getRelationshipType(userId);
    let _location;
    let tmp4 = getSteamFriendRequestNoteDefault;
    if (context != null) {
      _location = context.location;
    }
    obj = { location: _location, steamAccountId, relationshipType, type, accounts: ConnectedAccountsStore.getAccounts() };
    const tmp4Result = tmp4(obj);
    const HTTP = type(1289).HTTP;
    const request = { url: closure_9.USER_RELATIONSHIP(userId), body: obj2, context, oldFormErrors: true, rejectWithError: tmp7Result.rejectWithMigratedError() };
    const put = HTTP.put;
    obj2 = { type, from_friend_suggestion: fromFriendSuggestion, confirm_stranger_request: confirmStrangerRequest };
    const tmp7 = type;
    if (null == tmp4Result) {
      obj3 = {};
    } else {
      obj3 = { note: tmp4Result };
    }
    const merged = Object.assign(obj3);
    const merged1 = Object.assign(captchaPayload);
    tmp7Result = tmp7(1289);
    const putResult = put(request);
    const nextPromise = putResult.then(() => {
      if (type === unpackModuleId.BLOCKED) {
        if (relationshipType !== unpackModuleId.BLOCKED) {
          obj2 = QualtricsActionCreatorsDefault;
          obj2.fireSurveyAction(SurveyActionTypes.SurveyActionTypes.USER_BLOCKED);
        }
        if (closure_1 != null) {
          tmp14();
        }
      }
      const tmp4 = null != type && type !== unpackModuleId.FRIEND;
      if (!tmp4) {
        if (relationshipType === unpackModuleId.PENDING_INCOMING) {
          obj = QualtricsActionCreatorsDefault;
          obj.fireSurveyAction(SurveyActionTypes.SurveyActionTypes.FRIEND_REQUEST_ACCEPTED);
        } else if (tmp5 === unpackModuleId.NONE) {
          const obj3 = QualtricsActionCreatorsDefault;
          obj3.fireSurveyAction(SurveyActionTypes.SurveyActionTypes.FRIEND_REQUEST_SENT);
        }
      }
    });
    return nextPromise.catch((error) => {
      obj = UserUtilsDefault;
      handleRelationshipAddError(error, SHOW_ALWAYS, obj.getUserTag(closure_3), type);
    });
  },
  acceptFriendRequest(captchaPayload) {
    return obj2.addRelationship(captchaPayload, function onSuccess() {
      const AccessibilityAnnouncer = require("shared").AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const intl = require("intl").intl;
      announce(intl.string(require("intl").t["3goNa5"]));
    });
  },
  cancelFriendRequest(arg0, arg1) {
    return obj2.removeRelationship(arg0, arg1, function onSuccess() {
      const AccessibilityAnnouncer = require("shared").AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const intl = require("intl").intl;
      announce(intl.string(require("intl").t.pLUaxR));
    });
  },
  removeFriend(arg0, arg1) {
    obj2.removeRelationship(arg0, arg1, function onSuccess() {
      const AccessibilityAnnouncer = require("shared").AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const intl = require("intl").intl;
      announce(intl.string(require("intl").t.vGSLa2));
    });
  },
  blockUser(id, context, channelId) {
    let closure_0 = id;
    let closure_1 = channelId;
    obj = { userId: id, context, type: constants2.BLOCKED };
    return obj2.addRelationship(obj, function onSuccess() {
      const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      obj = SafetyToastsUtils;
      announce(obj.getSafetyToastTypeContent(SafetyToastType.BLOCK_SUCCESS, id, channelId));
    });
  },
  unblockUser(id, arg1, channelId, onError) {
    let closure_0 = id;
    let closure_1 = channelId;
    let closure_2 = onError;
    onError = undefined;
    const removeRelationship = obj2.removeRelationship;
    if (onError != null) {
      onError = onError.onError;
    }
    return removeRelationship(id, arg1, function onSuccess() {
      const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      obj = SafetyToastsUtils;
      announce(obj.getSafetyToastTypeContent(SafetyToastType.UNBLOCK_SUCCESS, id, channelId));
      const tmp2 = onError;
      if (onError != null) {
        const onSuccess = tmp2.onSuccess;
        if (onSuccess != null) {
          onSuccess();
        }
      }
    }, onError);
  },
  removeRelationship(userId, context, arg2, arg3) {
    let closure_0;
    _require = arg2;
    let closure_1 = arg3;
    const HTTP = require("HTTPUtils").HTTP;
    obj = { url: closure_9.USER_RELATIONSHIP(userId), context, oldFormErrors: true, rejectWithError: obj2.rejectWithMigratedError() };
    const del = HTTP.del;
    obj2 = require("HTTPUtils");
    const delResult = del(obj);
    const nextPromise = delResult.then(() => {
      if (closure_0 != null) {
        tmp();
      }
    });
    return nextPromise.catch(() => {
      const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const intl = intl14.intl;
      announce(intl.string(intl14.t.n6Jo3E));
      if (null != closure_1) {
        closure_1();
      } else {
        obj = SafetyToastsActionCreatorsDefault;
        obj.showFailedToast();
      }
    });
  },
  updateRelationship(userId, c0) {
    let body;
    let obj3;
    const HTTP = HTTPUtils.HTTP;
    const request = { url: React4.USER_RELATIONSHIP(userId), body, rejectWithError: obj3.rejectWithMigratedError() };
    const patch = HTTP.patch;
    body = { nickname: c0 };
    obj3 = HTTPUtils;
    return patch(request);
  },
  fetchRelationships() {
    const HTTP = HTTPUtils.HTTP;
    obj = { url: React4.USER_RELATIONSHIPS(), oldFormErrors: true, rejectWithError: true };
    const value = HTTP.get(obj);
    value.then((body) => {
      obj = DispatcherDefault;
      obj2 = { type: "LOAD_RELATIONSHIPS_SUCCESS", relationships: body.body };
      return obj.dispatch(obj2);
    }, () => {
      obj = DispatcherDefault;
      return obj.dispatch({ type: "LOAD_RELATIONSHIPS_FAILURE" });
    });
  },
  clearPendingRelationships() {
    let obj3;
    let query;
    const HTTP = HTTPUtils.HTTP;
    const request = { url: React4.USER_RELATIONSHIPS(), query, rejectWithError: obj3.rejectWithMigratedError() };
    const del = HTTP.del;
    query = { relationship_type: unpackModuleId.PENDING_INCOMING };
    obj3 = HTTPUtils;
    const delResult = del(request);
    const nextPromise = delResult.then(() => {
      obj = DispatcherDefault;
      obj.dispatch({ type: "RELATIONSHIP_PENDING_INCOMING_REMOVED" });
    });
    return nextPromise.catch(() => {
      const AccessibilityAnnouncer = require("shared").AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const intl = require("intl").intl;
      announce(intl.string(require("intl").t.n6Jo3E));
    });
  },
  clearPendingSpamAndIgnored() {
    let filters;
    let obj4;
    let query;
    const HTTP = HTTPUtils.HTTP;
    const request = { url: React4.USER_RELATIONSHIPS(), query, body: obj2, rejectWithError: obj4.rejectWithMigratedError() };
    const del = HTTP.del;
    query = { relationship_type: unpackModuleId.PENDING_INCOMING };
    obj2 = { filters: items };
    obj4 = HTTPUtils;
    const delResult = del(request);
    const nextPromise = delResult.then(() => {
      obj = DispatcherDefault;
      obj2 = { type: "RELATIONSHIP_PENDING_INCOMING_REMOVED", filters };
      obj.dispatch(obj2);
    });
    return nextPromise.catch(() => {
      const AccessibilityAnnouncer = require("shared").AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const intl = require("intl").intl;
      announce(intl.string(require("intl").t.n6Jo3E));
    });
  },
  ignoreUser(id, IGNORE_CONFIRMATION_ACTION_SHEET, channelId) {
    let obj3;
    let userId;
    _require = id;
    const HTTP = require("HTTPUtils").HTTP;
    obj = { url: closure_9.IGNORE_USER(id), context: obj2, rejectWithError: obj3.rejectWithMigratedError() };
    const put = HTTP.put;
    obj2 = { location: IGNORE_CONFIRMATION_ACTION_SHEET };
    obj3 = require("HTTPUtils");
    const putResult = put(obj);
    const nextPromise = putResult.then(() => {
      obj = DispatcherDefault;
      obj2 = { type: "RELATIONSHIP_IGNORE_USER_SUCCESS", userId, timestamp: Date.now() };
      obj.dispatch(obj2);
      const obj3 = SafetyToastsActionCreatorsDefault;
      const result = obj3.showIgnoreSuccessToast(userId, channelId);
      const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const obj4 = SafetyToastsUtils;
      announce(obj4.getSafetyToastTypeContent(SafetyToastType.IGNORE_SUCCESS, userId, channelId));
    });
    return nextPromise.catch(() => {
      obj = channelId(dependencyMap[23]);
      obj.showFailedToast();
      const AccessibilityAnnouncer = userId(dependencyMap[21]).AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const intl = userId(dependencyMap[11]).intl;
      announce(intl.string(userId(dependencyMap[11]).t.n6Jo3E));
    });
  },
  unignoreUser(id, UserProfileRemediatedNotice, channelId) {
    let obj3;
    let userId;
    _require = id;
    const HTTP = require("HTTPUtils").HTTP;
    obj = { url: closure_9.IGNORE_USER(id), context: obj2, rejectWithError: obj3.rejectWithMigratedError() };
    const del = HTTP.del;
    obj2 = { location: UserProfileRemediatedNotice };
    obj3 = require("HTTPUtils");
    const delResult = del(obj);
    const nextPromise = delResult.then(() => {
      obj = DispatcherDefault;
      obj2 = { type: "RELATIONSHIP_UNIGNORE_USER_SUCCESS", userId };
      obj.dispatch(obj2);
      const obj3 = SafetyToastsActionCreatorsDefault;
      const result = obj3.showUnignoreSuccessToast(userId, channelId);
      const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const obj4 = SafetyToastsUtils;
      announce(obj4.getSafetyToastTypeContent(SafetyToastType.UNIGNORE_SUCCESS, userId, channelId));
    });
    return nextPromise.catch(() => {
      obj = channelId(dependencyMap[23]);
      obj.showFailedToast();
      const AccessibilityAnnouncer = userId(dependencyMap[21]).AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const intl = userId(dependencyMap[11]).intl;
      announce(intl.string(userId(dependencyMap[11]).t.n6Jo3E));
    });
  }
};
let result = size.fileFinishedImporting("actions/RelationshipActionCreators.tsx");

export default obj2;
export { RelationshipErrorUXConfig };
