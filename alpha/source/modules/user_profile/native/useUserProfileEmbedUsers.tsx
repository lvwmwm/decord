// Module ID: 11865
// Function ID: 11866
// Name: useUserProfileEmbedUsers
// Dependencies: [19, 5239, 8621, 1233, 5087, 5150, 5180, 6094, 5294, 1389, 7842, 11866, 504, 1453, 11873, 2]
// Exports: default

// Module 11865 (useUserProfileEmbedUsers)
import UserProfileEmbedUsers from "UserProfileEmbedUsers" /* 11866 */;
import UserProfileEmbedRenderingMobileExperiment from "UserProfileEmbedRenderingMobileExperiment" /* 11873 */;
import react_mod from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5239 */;
import UserAffinitiesV2Store from "UserAffinitiesV2Store" /* 8621 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import ChannelStore from "ChannelStore" /* 5087 */;
import GuildMemberStore from "GuildMemberStore" /* 5150 */;
import RelationshipStore from "RelationshipStore" /* 5180 */;
import SortedGuildStore from "SortedGuildStore" /* 6094 */;
import StreamerModeStore from "StreamerModeStore" /* 5294 */;
import UserStore from "UserStore" /* 1389 */;
import UserProfileStore from "UserProfileStore" /* 7842 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

let react = react_mod;
const result = size.fileFinishedImporting("modules/user_profile/native/useUserProfileEmbedUsers.tsx");

export default function useUserProfileEmbedUsers(arg0, arg1, arg2) {
  let closure_0;
  let closure_1;
  let closure_2;
  _require = arg0;
  dependencyMap = arg1;
  react = arg2;
  const items = [arg0];
  const memo = react.useMemo(() => {
    const obj = UserProfileEmbedUsers;
    return obj.collectUserProfileEmbedUserIds(closure_0);
  }, items);
  const useStateFromStores = require("get initialized").useStateFromStores;
  const tmp2 = require("get initialized");
  const items1 = [require("ApexExperiment").ApexExperimentStore, UserStore, UserProfileStore, GuildMemberStore, ChannelStore, RelationshipStore, UserSettingsProtoStore, memo, StreamerModeStore, UserAffinitiesV2Store, SortedGuildStore];
  const items2 = [memo, arg1, arg2];
  return useStateFromStores(items1, () => {
    if (memo.length > 0) {
      let NO_USER_PROFILE_EMBED_USERS;
      const obj = UserProfileEmbedRenderingMobileExperiment;
      if (obj.getIsUserProfileEmbedRenderingMobileEnabled("Messages")) {
        const getUserProfileEmbedUsers = UserProfileEmbedUsers.getUserProfileEmbedUsers;
        UserProfileEmbedUsers;
        NO_USER_PROFILE_EMBED_USERS = getUserProfileEmbedUsers(tmp, closure_1, closure_2);
      }
      return NO_USER_PROFILE_EMBED_USERS;
    }
    NO_USER_PROFILE_EMBED_USERS = UserProfileEmbedUsers.NO_USER_PROFILE_EMBED_USERS;
  }, items2, require("UserProfileEmbedUsers").areUserProfileEmbedUsersEqual);
};
