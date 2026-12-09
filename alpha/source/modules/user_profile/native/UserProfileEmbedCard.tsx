// Module ID: 11829
// Function ID: 11830
// Name: UserProfileEmbedCard
// Dependencies: [5116, 5146, 1389, 7808, 1089, 575, 5028, 8428, 5259, 8401, 8757, 5820, 8627, 2]
// Exports: userProfileEmbedCardKey

// Module 11829 (UserProfileEmbedCard)
import nativeDefault from "native" /* 575 */;
import NicknameUtilsDefault from "NicknameUtils" /* 5820 */;
import renderer_EmbedUtils from "renderer/EmbedUtils" /* 8401 */;
import createDisplayNameStylesMobile from "createDisplayNameStylesMobile" /* 8428 */;
import NativeChatCapabilities from "NativeChatCapabilities" /* 8627 */;
import useDisplayProfile from "useDisplayProfile" /* 8757 */;
import GuildMemberStore from "GuildMemberStore" /* 5116 */;
import RelationshipStore from "RelationshipStore" /* 5146 */;
import UserStore from "UserStore" /* 1389 */;
import UserProfileStore from "UserProfileStore" /* 7808 */;
import ColorUtils from "utils/ColorUtils" /* 1089 */;
import size from "module_2" /* 2 */;

function readUserProfileEmbedCard(code, guild_id, id) {
  let _private;
  let bannerURL;
  let primaryColor;
  let str2;
  let str3;
  let tmp17Result5;
  let tmp17Result6;
  let userTag;
  const user = UserStore.getUser(code);
  if (null == user) {
    const isFetchingProfileResult = UserProfileStore.isFetchingProfile(code, guild_id);
    const tmp16 = !isFetchingProfileResult && null != UserProfileStore.getUserProfile(code);
    return tmp16 ? closure_8 : closure_7;
  } else {
    let tmp8;
    let obj4;
    const obj11 = useDisplayProfile;
    const displayProfile = obj11.getDisplayProfile(code, guild_id);
    let guildId = guild_id;
    if (null != displayProfile) {
      guildId = displayProfile.guildId;
    }
    const obj2 = NicknameUtilsDefault;
    const name = obj2.getName(guild_id, id, user);
    const tmp17Result = renderer_EmbedUtils;
    const assetUriForEmbed = tmp17Result.getAssetUriForEmbed(user.getAvatarSource(guildId));
    const isBlockedResult = RelationshipStore.isBlocked(code);
    const isIgnoredResult = RelationshipStore.isIgnored(code);
    const tmp2 = importDefault;
    if (isBlockedResult) {
      if (!isIgnoredResult) {
        let str = "ignore";
        if (isBlockedResult) {
          str = "block";
        }
        tmp8 = str;
      } else {
        const IgnoreProfileSpeedbumpDisabled = tmp17(5028).IgnoreProfileSpeedbumpDisabled;
        tmp8 = null;
      }
    } else {
      tmp8 = null;
    }
    if (null != tmp8) {
      obj4 = { type: "restricted", speedBumpType: tmp8, displayName: name, avatarUri: assetUriForEmbed };
      const obj = { type: "restricted", speedBumpType: tmp8, displayName: name, avatarUri: assetUriForEmbed };
    } else {
      const tmp17Result4 = NativeChatCapabilities;
      if (tmp17Result4.nativeChatSupportsUserProfileEmbed()) {
        let member = null;
        if (null != guild_id) {
          member = GuildMemberStore.getMember(guild_id, user.id);
        }
        const obj3 = { type: "native_card", title: name, displayNameStyles: tmp17Result5.createDisplayNameStylesMobile(user, member), username: userTag, pronouns: str3, avatarUri: tmp17Result6.getAssetUriForEmbed(user.getAvatarSource(guild_id, false, 80)), bannerUri: bannerURL, bannerColor: primaryColor };
        userTag = null;
        tmp17Result5 = createDisplayNameStylesMobile;
        if (!user.isProvisional) {
          const tmp2Result = tmp2(5259);
          userTag = tmp2Result.getUserTag(user);
        }
        str3 = undefined;
        if (displayProfile != null) {
          str3 = displayProfile.pronouns;
        }
        if (str3 == null) {
          str3 = "";
        }
        bannerURL = undefined;
        tmp17Result6 = renderer_EmbedUtils;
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
    const items1 = [, , , , , , , ];
    ({ type: arr2[0], title: arr2[1] } = tmp);
    items1[2] = _String2(str3);
    let str4 = tmp.username;
    if (str4 == null) {
      str4 = "";
    }
    items1[3] = str4;
    ({ pronouns: arr2[4], avatarUri: arr2[5], bannerUri } = tmp);
    if (bannerUri == null) {
      bannerUri = "";
    }
    items1[6] = bannerUri;
    const _String3 = String;
    items1[7] = String(tmp.bannerColor);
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
