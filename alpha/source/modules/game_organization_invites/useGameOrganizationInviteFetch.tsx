// Module ID: 20390
// Function ID: 20391
// Name: useGameOrganizationInviteFetch
// Dependencies: [5, 11566, 11567, 1071, 504, 1088, 12156, 12157, 2]

// Module 20390 (useGameOrganizationInviteFetch)
import Constants from "Constants" /* 1071 */;
import DurationsDefault from "Durations" /* 1088 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11567 */;
import isRetryableFetchErrorDefault from "isRetryableFetchError" /* 12156 */;
import GameOrganizationInviteActionCreatorsDefault from "GameOrganizationInviteActionCreators" /* 12157 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import GameOrganizationInviteStore from "GameOrganizationInviteStore" /* 11566 */;
import get_initialized from "get initialized" /* 504 */;
import size from "module_2" /* 2 */;

let c1, c2;

let obj2;
const constants = GameOrganizationInviteConstants.GameOrganizationInviteStates;
const QueryIds = Constants.QueryIds;
let obj = {
  getQueryId: QueryIds.GAME_ORGANIZATION_INVITE,
  staleAfter: 5 * DurationsDefault.Seconds.MINUTE,
  failureStaleAfter: 5 * DurationsDefault.Seconds.MINUTE,
  retryConfig: obj2,
  get(arg0) {
    if (null == arg0) {
      return null;
    } else {
      const invite = GameOrganizationInviteStore.getInvite(arg0);
      let state;
      if (invite != null) {
        state = invite.state;
      }
      let tmp5 = null;
      if (state === constants.RESOLVED) {
        tmp5 = invite;
      }
      return tmp5;
    }
  },
  load() {
    return closure_2(...arguments);
  }
};
const createFetchStore = get_initialized.createFetchStore;
obj2 = { retryableErrors: isRetryableFetchErrorDefault };
let closure_2 = _asyncToGenerator(async (arg0, value) => {
  let obj2;
  let closure_0 = arg0;
  if (c1 === 2) {
    c1 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp2 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c1 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c1 = 3;
          throw value;
        } else if (arg0 === 2) {
          c1 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else if (null != closure_0) {
          c2 = 1;
          c1 = 1;
          const obj5 = { value: obj2.resolveGameOrganizationInvite(tmp4), done: false };
          obj2 = GameOrganizationInviteActionCreatorsDefault;
          return obj5;
        }
      } else if (arg0 === 1) {
        c1 = 3;
        throw value;
      } else if (arg0 === 2) {
        c1 = 3;
        const obj = { value, done: true };
        return obj;
      }
      c1 = 3;
      return { value: "IconComponent", done: "IconComponent" };
    } catch (tmp8) {
      c1 = 3;
      throw tmp8;
    }
  }
});
const fetchStore = createFetchStore(GameOrganizationInviteStore, obj);
const result = size.fileFinishedImporting("modules/game_organization_invites/useGameOrganizationInviteFetch.tsx");

export const useGameOrganizationInviteFetch = fetchStore;
