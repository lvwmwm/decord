// Module ID: 8801
// Function ID: 8802
// Name: maybeFetchUserProfile
// Dependencies: [5, 5091, 5154, 7847, 8345, 8697, 7690, 7857, 8802, 5361, 2]
// Exports: default, hasRecentProfileFetchFailure

// Module 8801 (maybeFetchUserProfile)
import ConnectionsUtils from "ConnectionsUtils" /* 7690 */;
import UserActionCreators from "UserActionCreators" /* 7857 */;
import CollectiblesActionCreators from "CollectiblesActionCreators" /* 8345 */;
import useAvatarColor from "useAvatarColor" /* 8697 */;
import preloadUserBannerImageDefault from "preloadUserBannerImage" /* 8802 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import GuildMemberStore from "GuildMemberStore" /* 5154 */;
import UserProfileStore from "UserProfileStore" /* 7847 */;
import size from "module_2" /* 2 */;

let obj = function _waitForProfileFetch() {
  obj = _asyncToGenerator(async (value) => {
    let c2 = 0;
    let c1 = 0;
    return (async (arg0) => {
      await value;
      return true;
    })();
  });
  return obj(...arguments);
};
let result = size.fileFinishedImporting("modules/user_profile/maybeFetchUserProfile.tsx");

export default function maybeFetchUserProfile(id, guildIconURL) {
  let tmp36;
  let type;
  let withMutualGuilds;
  function waitForProfileFetch() {
    return obj(...arguments);
  }
  obj = arg2;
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
    return Promise.resolve(false);
  } else if (UserProfileStore.isFetchingProfile(id, guildId)) {
    return Promise.resolve(false);
  } else {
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
    let tmp12 = 404 === status;
    if (!tmp12) {
      let status1;
      if (tmp7 != null) {
        const fetchError2 = tmp7.fetchError;
        if (fetchError2 != null) {
          status1 = fetchError2.status;
        }
      }
      tmp12 = 429 === status1;
    }
    if (tmp12) {
      const _Date2 = Date;
      let num4;
      const timestamp1 = Date.now();
      if (tmp7 != null) {
        num4 = tmp7.fetchEndedAt;
      }
      if (num4 == null) {
        num4 = 0;
      }
      tmp12 = timestamp1 - num4 < 60000;
    }
    if (tmp12) {
      return Promise.resolve(false);
    } else {
      let profileEffect;
      let profileFrame;
      const mutualGuilds = obj9.getMutualGuilds(id);
      const mutualFriends = obj9.getMutualFriends(id);
      const tmp18 = null == guildId ? null == userProfile : null == guildMemberProfile;
      let tmp19 = !tmp18;
      if (tmp19) {
        let tmp20 = diff >= 60000;
        if (!tmp20) {
          tmp20 = null == mutualGuilds && withMutualGuilds;
        }
        if (!tmp20) {
          tmp20 = null == mutualFriends && flag2;
        }
        if (!tmp20) {
          tmp20 = null == tmp17 && flag;
        }
        tmp19 = tmp20;
      }
      if (!tmp18) {
        if (!tmp19) {
          return Promise.resolve(false);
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
      const obj5 = { type, withMutualGuilds, withMutualFriends: flag2, withMutualFriendsCount: flag, guildId, joinRequestId: tmp2, abortSignal: tmp3, connectionsRoleId: tmp36 };
      tmp36 = undefined;
      if (null != guildId) {
        const obj6 = { guildMember: GuildMemberStore.getMember(guildId, id), channel: ChannelStore.getChannel(tmp) };
        const getVisibleConnectionsRole = ConnectionsUtils.getVisibleConnectionsRole;
        ConnectionsUtils;
        const visibleConnectionsRole = getVisibleConnectionsRole(obj6);
        id = undefined;
        if (visibleConnectionsRole != null) {
          id = visibleConnectionsRole.id;
        }
        tmp36 = id;
      }
      const obj7 = UserActionCreators;
      const profile = obj7.fetchProfile(id, obj5, preloadUserBannerImageDefault);
      const tmp44 = require;
      if (tmp19) {
        let resolved;
        if (!flag3) {
          const tmp44Result = tmp44(5361);
          tmp44Result.ignoreErrors(profile);
          resolved = Promise.resolve(true);
        }
        return resolved;
      }
      resolved = waitForProfileFetch(profile);
    }
  }
};
export function hasRecentProfileFetchFailure(userProfile) {
  let status;
  if (userProfile != null) {
    const fetchError = userProfile.fetchError;
    if (fetchError != null) {
      status = fetchError.status;
    }
  }
  let tmp2 = 404 === status;
  if (!tmp2) {
    let status1;
    if (userProfile != null) {
      const fetchError2 = userProfile.fetchError;
      if (fetchError2 != null) {
        status1 = fetchError2.status;
      }
    }
    tmp2 = 429 === status1;
  }
  if (tmp2) {
    const _Date = Date;
    let num2;
    const timestamp = Date.now();
    if (userProfile != null) {
      num2 = userProfile.fetchEndedAt;
    }
    if (num2 == null) {
      num2 = 0;
    }
    tmp2 = timestamp - num2 < 60000;
  }
  return tmp2;
}
