// Module ID: 12002
// Function ID: 12003
// Name: useUserProfileEmbedUsers
// Dependencies: [19, 5328, 8450, 8466, 8738, 1234, 5179, 5240, 5269, 6192, 5528, 1391, 7953, 12003, 504, 1455, 8780, 12011, 12012, 2]
// Exports: default

// Module 12002 (useUserProfileEmbedUsers)
import NativeChatCapabilities from "NativeChatCapabilities" /* 8780 */;
import UserProfileEmbedUsers from "UserProfileEmbedUsers" /* 12003 */;
import UserProfileEmbedRenderingMobileExperiment from "UserProfileEmbedRenderingMobileExperiment" /* 12011 */;
import UserProfileEmbedFrameFetchesDefault from "UserProfileEmbedFrameFetches" /* 12012 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5328 */;
import CollectiblesCategoryStore from "CollectiblesCategoryStore" /* 8450 */;
import CollectiblesPurchaseStore from "CollectiblesPurchaseStore" /* 8466 */;
import UserAffinitiesV2Store from "UserAffinitiesV2Store" /* 8738 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import ChannelStore from "ChannelStore" /* 5179 */;
import GuildMemberStore from "GuildMemberStore" /* 5240 */;
import RelationshipStore from "RelationshipStore" /* 5269 */;
import SortedGuildStore from "SortedGuildStore" /* 6192 */;
import StreamerModeStore from "StreamerModeStore" /* 5528 */;
import UserStore from "UserStore" /* 1391 */;
import UserProfileStore from "UserProfileStore" /* 7953 */;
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
