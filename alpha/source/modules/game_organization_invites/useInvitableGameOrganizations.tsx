// Module ID: 12170
// Function ID: 12171
// Name: useInvitableGameOrganizations
// Dependencies: [5, 12171, 1071, 504, 1088, 12172, 12173, 12168, 12169, 2]
// Exports: default, useIsLinkedGameOrganizationInvitable

// Module 12170 (useInvitableGameOrganizations)
import Constants from "Constants" /* 1071 */;
import DurationsDefault from "Durations" /* 1088 */;
import useCanInviteGuildIdsDefault from "useCanInviteGuildIds" /* 12168 */;
import useCanInviteToLinkedGameOrganizationDefault from "useCanInviteToLinkedGameOrganization" /* 12169 */;
import isRetryableFetchErrorDefault from "isRetryableFetchError" /* 12172 */;
import GameOrganizationInviteActionCreatorsDefault from "GameOrganizationInviteActionCreators" /* 12173 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import InvitableGameOrganizationStore from "InvitableGameOrganizationStore" /* 12171 */;
import get_initialized from "get initialized" /* 504 */;
import size from "module_2" /* 2 */;

let c1, c2;

let obj2;
let closure_4 = [];
const QueryIds = Constants.QueryIds;
let obj = {
  getQueryId: QueryIds.INVITABLE_GAME_ORGANIZATIONS,
  staleAfter: DurationsDefault.Seconds.MINUTE,
  failureStaleAfter: DurationsDefault.Seconds.MINUTE,
  retryConfig: obj2,
  get(guildIds) {
    return InvitableGameOrganizationStore.getInvitableGameOrganizations(guildIds);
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
      return { value: "JSON", done: "JSON" };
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
        } else {
          c2 = 1;
          c1 = 1;
          const obj5 = { value: obj2.fetchInvitableGameOrganizations(closure_0), done: false };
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
      } else {
        c1 = 3;
        return { value: "JSON", done: "JSON" };
      }
    } catch (tmp7) {
      c1 = 3;
      throw tmp7;
    }
  }
});
const fetchStore = createFetchStore(InvitableGameOrganizationStore, obj);
const result = size.fileFinishedImporting("modules/game_organization_invites/useInvitableGameOrganizations.tsx");

export default function useInvitableGameOrganizations(arg0) {
  return fetchStore(useCanInviteGuildIdsDefault(arg0));
};
export const useInvitableGameOrganizationsFetch = fetchStore;
export function useIsLinkedGameOrganizationInvitable(guild, guild_action_sheet) {
  const f103749 = (organization) => organization.organization.guildId === id.id;
  let closure_0 = guild;
  let tmp = useCanInviteToLinkedGameOrganizationDefault(guild, guild_action_sheet);
  let tmp2 = useCanInviteGuildIdsDefault(guild_action_sheet);
  const tmp3 = fetchStore;
  if (!tmp) {
    tmp2 = closure_4;
  }
  const data = tmp3(tmp2).data;
  if (tmp) {
    tmp = null == data || data.some(f103749);
    null == data || data.some(f103749);
  }
  return tmp;
}
