// Module ID: 11796
// Function ID: 11797
// Name: UserProfileEmbedCard
// Dependencies: [5101, 5131, 1389, 7791, 1089, 575, 5013, 8413, 8386, 8741, 5806, 8612, 2]
// Exports: userProfileEmbedCardKey

// Module 11796 (UserProfileEmbedCard)
import nativeDefault from "native" /* 575 */;
import NicknameUtilsDefault from "NicknameUtils" /* 5806 */;
import renderer_EmbedUtils from "renderer/EmbedUtils" /* 8386 */;
import createDisplayNameStylesMobile from "createDisplayNameStylesMobile" /* 8413 */;
import NativeChatCapabilities from "NativeChatCapabilities" /* 8612 */;
import useDisplayProfile from "useDisplayProfile" /* 8741 */;
import GuildMemberStore from "GuildMemberStore" /* 5101 */;
import RelationshipStore from "RelationshipStore" /* 5131 */;
import UserStore from "UserStore" /* 1389 */;
import UserProfileStore from "UserProfileStore" /* 7791 */;
import ColorUtils from "utils/ColorUtils" /* 1089 */;
import size from "module_2" /* 2 */;

function readUserProfileEmbedCard(code, guild_id, id) {
  let _private;
  let bannerURL;
  let primaryColor;
  let str2;
  let tmp16Result5;
  let tmp16Result6;
  const user = UserStore.getUser(code);
  if (null == user) {
    const isFetchingProfileResult = UserProfileStore.isFetchingProfile(code, guild_id);
    const tmp15 = !isFetchingProfileResult && null != UserProfileStore.getUserProfile(code);
    return tmp15 ? closure_8 : closure_7;
  } else {
    let tmp8;
    let obj4;
    const obj10 = useDisplayProfile;
    const displayProfile = obj10.getDisplayProfile(code, guild_id);
    let guildId = guild_id;
    if (null != displayProfile) {
      guildId = displayProfile.guildId;
    }
    const obj2 = NicknameUtilsDefault;
    const name = obj2.getName(guild_id, id, user);
    const tmp16Result = renderer_EmbedUtils;
    const assetUriForEmbed = tmp16Result.getAssetUriForEmbed(user.getAvatarSource(guildId));
    const isBlockedResult = RelationshipStore.isBlocked(code);
    const isIgnoredResult = RelationshipStore.isIgnored(code);
    if (isBlockedResult) {
      if (!isIgnoredResult) {
        let str = "ignore";
        if (isBlockedResult) {
          str = "block";
        }
        tmp8 = str;
      } else {
        const IgnoreProfileSpeedbumpDisabled = tmp16(5013).IgnoreProfileSpeedbumpDisabled;
        tmp8 = null;
      }
    } else {
      tmp8 = null;
    }
    if (null != tmp8) {
      obj4 = { type: "restricted", speedBumpType: tmp8, displayName: name, avatarUri: assetUriForEmbed };
      const obj = { type: "restricted", speedBumpType: tmp8, displayName: name, avatarUri: assetUriForEmbed };
    } else {
      const tmp16Result4 = NativeChatCapabilities;
      if (tmp16Result4.nativeChatSupportsUserProfileEmbed()) {
        let member = null;
        if (null != guild_id) {
          member = GuildMemberStore.getMember(guild_id, user.id);
        }
        const obj3 = { type: "native_card", title: name, displayNameStyles: tmp16Result5.createDisplayNameStylesMobile(user, member), avatarUri: tmp16Result6.getAssetUriForEmbed(user.getAvatarSource(guild_id, false, 80)), bannerUri: bannerURL, bannerColor: primaryColor };
        tmp16Result5 = createDisplayNameStylesMobile;
        bannerURL = undefined;
        tmp16Result6 = renderer_EmbedUtils;
        if (displayProfile != null) {
          bannerURL = displayProfile.getBannerURL({ canAnimate: false, size: 600 });
        }
        if (bannerURL == null) {
          bannerURL = null;
        }
        primaryColor = undefined;
        if (displayProfile != null) {
          primaryColor = displayProfile.primaryColor;
        }
        if (primaryColor == null) {
          primaryColor = closure_9;
        }
        obj4 = obj3;
      } else {
        obj4 = { type: "card", title: name, username: user.username, pronouns: str2, avatarUri: assetUriForEmbed, isPrivate: true === _private };
        str2 = undefined;
        if (displayProfile != null) {
          str2 = displayProfile.pronouns;
        }
        if (str2 == null) {
          str2 = "";
        }
        _private = undefined;
        if (displayProfile != null) {
          _private = displayProfile.private;
        }
      }
    }
    return obj4;
  }
}
let closure_7 = { type: "loading" };
let closure_8 = { type: "hidden" };
let closure_9 = ColorUtils.hex2int(nativeDefault.unsafe_rawColors.PRIMARY_800);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileEmbedCard.tsx");

export { readUserProfileEmbedCard };
export function userProfileEmbedCardKey(nextResult, guild_id, id) {
  let bannerUri;
  const tmp = readUserProfileEmbedCard(nextResult, guild_id, id);
  if ("restricted" === tmp.type) {
    const items = [, , , ];
    ({ type: arr3[0], speedBumpType: arr3[1], displayName: arr3[2], avatarUri: arr3[3] } = tmp);
    return items.join("\0");
  } else if ("native_card" === tmp.type) {
    const displayNameStyles = tmp.displayNameStyles;
    let str3;
    const _String2 = String;
    if (displayNameStyles != null) {
      str3 = displayNameStyles.fontId;
    }
    if (str3 == null) {
      str3 = "";
    }
    const items1 = [, , , , , ];
    ({ type: arr2[0], title: arr2[1] } = tmp);
    items1[2] = _String2(str3);
    ({ avatarUri: arr2[3], bannerUri } = tmp);
    if (bannerUri == null) {
      bannerUri = "";
    }
    items1[4] = bannerUri;
    const _String3 = String;
    items1[5] = String(tmp.bannerColor);
    return items1.join("\0");
  } else {
    let type;
    if ("card" !== tmp.type) {
      type = tmp.type;
    } else {
      const items2 = [, , , , , ];
      ({ type: arr[0], title: arr[1], username: arr[2], pronouns: arr[3], avatarUri: arr[4] } = tmp);
      const _String = String;
      items2[5] = String(tmp.isPrivate);
      type = items2.join("\0");
    }
    return type;
  }
}
