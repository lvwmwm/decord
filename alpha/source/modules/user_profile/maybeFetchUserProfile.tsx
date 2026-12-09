// Module ID: 8754
// Function ID: 8755
// Name: maybeFetchUserProfile
// Dependencies: [5053, 5116, 7808, 8304, 8650, 7651, 7818, 8755, 5323, 2]
// Exports: default

// Module 8754 (maybeFetchUserProfile)
import ConnectionsUtils from "ConnectionsUtils" /* 7651 */;
import UserActionCreators from "UserActionCreators" /* 7818 */;
import CollectiblesActionCreators from "CollectiblesActionCreators" /* 8304 */;
import useAvatarColor from "useAvatarColor" /* 8650 */;
import preloadUserBannerImageDefault from "preloadUserBannerImage" /* 8755 */;
import ChannelStore from "ChannelStore" /* 5053 */;
import GuildMemberStore from "GuildMemberStore" /* 5116 */;
import UserProfileStore from "UserProfileStore" /* 7808 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/user_profile/maybeFetchUserProfile.tsx");

export default function maybeFetchUserProfile(id, guildIconURL) {
  let tmp34;
  let type;
  let withMutualGuilds;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  ({ withMutualGuilds, type } = obj);
  if (withMutualGuilds === undefined) {
    withMutualGuilds = false;
  }
  let flag = obj.withMutualFriendsCount;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = obj.withMutualFriends;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let flag3 = obj.waitForRefetch;
  if (flag3 === undefined) {
    flag3 = true;
  }
  const guildId = obj.guildId;
  if ("" === id) {
    return Promise.resolve();
  } else if (UserProfileStore.isFetchingProfile(id, guildId)) {
    return Promise.resolve();
  } else {
    let profileEffect;
    let profileFrame;
    const userProfile = obj9.getUserProfile(id);
    const guildMemberProfile = obj9.getGuildMemberProfile(id, guildId);
    let tmp7 = userProfile;
    if (null != guildId) {
      tmp7 = guildMemberProfile;
    }
    const _Date = Date;
    let num;
    const timestamp = Date.now();
    if (tmp7 != null) {
      num = tmp7.fetchEndedAt;
    }
    if (num == null) {
      num = 0;
    }
    let status;
    const diff = timestamp - num;
    if (tmp7 != null) {
      const fetchError = tmp7.fetchError;
      if (fetchError != null) {
        status = fetchError.status;
      }
    }
    let tmp12 = diff >= 60000;
    if (404 === status) {
      if (!tmp12) {
        return Promise.resolve();
      }
    } else {
      let status1;
      if (tmp7 != null) {
        const fetchError2 = tmp7.fetchError;
        if (fetchError2 != null) {
          status1 = fetchError2.status;
        }
      }
    }
    const mutualGuilds = obj9.getMutualGuilds(id);
    const mutualFriends = obj9.getMutualFriends(id);
    const tmp17 = null == guildId ? null == userProfile : null == guildMemberProfile;
    let tmp18 = !tmp17;
    if (tmp18) {
      if (!tmp12) {
        tmp12 = null == mutualGuilds && withMutualGuilds;
      }
      if (!tmp12) {
        tmp12 = null == mutualFriends && flag2;
      }
      if (!tmp12) {
        tmp12 = null == tmp16 && flag;
      }
      tmp18 = tmp12;
    }
    if (!tmp17) {
      if (!tmp18) {
        return Promise.resolve();
      }
    }
    if (null != guildId) {
      let profileEffect1;
      if (guildMemberProfile != null) {
        profileEffect1 = guildMemberProfile.profileEffect;
      }
      profileEffect = profileEffect1;
    } else if (userProfile != null) {
      profileEffect = userProfile.profileEffect;
    }
    if (null != profileEffect) {
      const obj2 = CollectiblesActionCreators;
      const result = obj2.maybeFetchCollectiblesProduct(profileEffect.skuId);
    }
    if (null != guildId) {
      let profileFrame1;
      if (guildMemberProfile != null) {
        profileFrame1 = guildMemberProfile.profileFrame;
      }
      profileFrame = profileFrame1;
    } else if (userProfile != null) {
      profileFrame = userProfile.profileFrame;
    }
    if (null != profileFrame) {
      const obj3 = CollectiblesActionCreators;
      const result1 = obj3.maybeFetchCollectiblesProduct(profileFrame.skuId);
    }
    if (null != guildIconURL) {
      const obj4 = useAvatarColor;
      obj4.maybeFetchColors(guildIconURL);
    }
    const obj5 = { type, withMutualGuilds, withMutualFriends: flag2, withMutualFriendsCount: flag, guildId, joinRequestId: tmp2, abortSignal: tmp3, connectionsRoleId: tmp34 };
    tmp34 = undefined;
    if (null != guildId) {
      const obj6 = { guildMember: GuildMemberStore.getMember(guildId, id), channel: ChannelStore.getChannel(tmp) };
      const getVisibleConnectionsRole = ConnectionsUtils.getVisibleConnectionsRole;
      ConnectionsUtils;
      const visibleConnectionsRole = getVisibleConnectionsRole(obj6);
      id = undefined;
      if (visibleConnectionsRole != null) {
        id = visibleConnectionsRole.id;
      }
      tmp34 = id;
    }
    const obj7 = UserActionCreators;
    const profile = obj7.fetchProfile(id, obj5, preloadUserBannerImageDefault);
    let resolved = profile;
    const tmp42 = require;
    if (tmp18) {
      resolved = profile;
      if (!flag3) {
        const tmp42Result = tmp42(5323);
        tmp42Result.ignoreErrors(profile);
        resolved = Promise.resolve();
      }
    }
    return resolved;
  }
};
