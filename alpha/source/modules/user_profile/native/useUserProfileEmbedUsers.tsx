// Module ID: 12321
// Function ID: 12322
// Name: useUserProfileEmbedUsers
// Dependencies: [19, 5399, 8524, 8540, 8818, 1234, 5250, 5311, 5340, 6262, 5599, 1392, 8027, 12322, 504, 1456, 8860, 12330, 12331, 2]
// Exports: default

// Module 12321 (useUserProfileEmbedUsers)
import NativeChatCapabilities from "NativeChatCapabilities" /* 8860 */;
import UserProfileEmbedUsers from "UserProfileEmbedUsers" /* 12322 */;
import UserProfileEmbedRenderingMobileExperiment from "UserProfileEmbedRenderingMobileExperiment" /* 12330 */;
import UserProfileEmbedFrameFetchesDefault from "UserProfileEmbedFrameFetches" /* 12331 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import CollectiblesCategoryStore from "CollectiblesCategoryStore" /* 8524 */;
import CollectiblesPurchaseStore from "CollectiblesPurchaseStore" /* 8540 */;
import UserAffinitiesV2Store from "UserAffinitiesV2Store" /* 8818 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import RelationshipStore from "RelationshipStore" /* 5340 */;
import SortedGuildStore from "SortedGuildStore" /* 6262 */;
import StreamerModeStore from "StreamerModeStore" /* 5599 */;
import UserStore from "UserStore" /* 1392 */;
import UserProfileStore from "UserProfileStore" /* 8027 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_0, dependencyMap;

const Messages = "Messages";
const result = size.fileFinishedImporting("modules/user_profile/native/useUserProfileEmbedUsers.tsx");

export default function useUserProfileEmbedUsers(arg0, arg1, arg2) {
  let closure_2;
  let memo;
  let ref;
  _require = arg0;
  let closure_1 = arg1;
  dependencyMap = arg2;
  const items = [arg0];
  memo = memo.useMemo(() => {
    const obj = UserProfileEmbedUsers;
    return obj.collectUserProfileEmbedUserIds(closure_0);
  }, items);
  const useStateFromStoresArray = require("get initialized").useStateFromStoresArray;
  const tmp2 = require("get initialized");
  const items1 = [require("ApexExperiment").ApexExperimentStore, UserStore, UserProfileStore, RelationshipStore, UserSettingsProtoStore, ref, CollectiblesPurchaseStore];
  const items2 = [memo, arg1];
  const stateFromStoresArray = useStateFromStoresArray(items1, () => {
    if (memo.length > 0) {
      const obj = NativeChatCapabilities;
      if (obj.nativeChatSupportsUserProfileEmbed()) {
        let NO_USER_PROFILE_EMBED_FRAME_SKU_IDS;
        const obj2 = UserProfileEmbedRenderingMobileExperiment;
        if (obj2.getIsUserProfileEmbedRenderingMobileEnabled(Messages)) {
          const getUnloadedUserProfileEmbedFrameSkuIds = UserProfileEmbedUsers.getUnloadedUserProfileEmbedFrameSkuIds;
          UserProfileEmbedUsers;
          NO_USER_PROFILE_EMBED_FRAME_SKU_IDS = getUnloadedUserProfileEmbedFrameSkuIds(tmp, closure_1);
        }
        return NO_USER_PROFILE_EMBED_FRAME_SKU_IDS;
      }
    }
    NO_USER_PROFILE_EMBED_FRAME_SKU_IDS = UserProfileEmbedUsers.NO_USER_PROFILE_EMBED_FRAME_SKU_IDS;
  }, items2);
  ref = memo.useRef(null);
  const effect = memo.useEffect(() => {
    const tmp = new UserProfileEmbedFrameFetchesDefault();
    closure_0 = tmp;
    ref.current = tmp;
    return () => closure_0.cancel();
  }, []);
  const items3 = [stateFromStoresArray];
  const effect1 = memo.useEffect(() => {
    const current = ref.current;
    if (current != null) {
      current.queue(stateFromStoresArray);
    }
  }, items3);
  const useStateFromStores = require("get initialized").useStateFromStores;
  const tmp6 = require("get initialized");
  const items4 = [require("ApexExperiment").ApexExperimentStore, UserStore, UserProfileStore, GuildMemberStore, ChannelStore, RelationshipStore, UserSettingsProtoStore, stateFromStoresArray, StreamerModeStore, UserAffinitiesV2Store, SortedGuildStore, ref, CollectiblesPurchaseStore];
  const items5 = [memo, arg1, arg2];
  return useStateFromStores(items4, () => {
    if (memo.length > 0) {
      let NO_USER_PROFILE_EMBED_USERS;
      const obj = UserProfileEmbedRenderingMobileExperiment;
      if (obj.getIsUserProfileEmbedRenderingMobileEnabled(Messages)) {
        const getUserProfileEmbedUsers = UserProfileEmbedUsers.getUserProfileEmbedUsers;
        UserProfileEmbedUsers;
        NO_USER_PROFILE_EMBED_USERS = getUserProfileEmbedUsers(tmp, closure_1, closure_2);
      }
      return NO_USER_PROFILE_EMBED_USERS;
    }
    NO_USER_PROFILE_EMBED_USERS = UserProfileEmbedUsers.NO_USER_PROFILE_EMBED_USERS;
  }, items5, require("UserProfileEmbedUsers").areUserProfileEmbedUsersEqual);
};
