// Module ID: 10550
// Function ID: 10551
// Name: getCurrentUserProfile
// Dependencies: [1391, 7953, 2]
// Exports: default

// Module 10550 (getCurrentUserProfile)
import UserStore from "UserStore" /* 1391 */;
import UserProfileStore from "UserProfileStore" /* 7953 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/getCurrentUserProfile.tsx");

export default function getCurrentUserProfile(guildId) {
  const currentUser = UserStore.getCurrentUser();
  let tmp2 = null;
  if (null != currentUser) {
    let guildMemberProfile;
    if (null != guildId) {
      guildMemberProfile = UserProfileStore.getGuildMemberProfile(currentUser.id, guildId);
    } else {
      guildMemberProfile = UserProfileStore.getUserProfile(currentUser.id);
    }
    tmp2 = guildMemberProfile;
  }
  return tmp2;
};
