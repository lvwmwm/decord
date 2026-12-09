// Module ID: 11789
// Function ID: 11790
// Name: UserProfileEmbedCard
// Dependencies: [5130, 1389, 7789, 1089, 575, 5013, 8381, 8735, 5805, 8606, 2]
// Exports: userProfileEmbedCardKey

// Module 11789 (UserProfileEmbedCard)
import nativeDefault from "native" /* 575 */;
import NicknameUtilsDefault from "NicknameUtils" /* 5805 */;
import renderer_EmbedUtils from "renderer/EmbedUtils" /* 8381 */;
import NativeChatCapabilities from "NativeChatCapabilities" /* 8606 */;
import useDisplayProfile from "useDisplayProfile" /* 8735 */;
import RelationshipStore from "RelationshipStore" /* 5130 */;
import UserStore from "UserStore" /* 1389 */;
import UserProfileStore from "UserProfileStore" /* 7789 */;
import ColorUtils from "utils/ColorUtils" /* 1089 */;
import size from "module_2" /* 2 */;

function readUserProfileEmbedCard(code, guild_id, id) {
  let _private;
  let bannerURL;
  let primaryColor;
  let str2;
  let tmp14Result4;
  const user = UserStore.getUser(code);
  if (null == user) {
    const isFetchingProfileResult = UserProfileStore.isFetchingProfile(code, guild_id);
    const tmp13 = !isFetchingProfileResult && null != UserProfileStore.getUserProfile(code);
    return tmp13 ? closure_7 : closure_6;
  } else {
    let tmp8;
    let obj4;
    const obj9 = useDisplayProfile;
    const displayProfile = obj9.getDisplayProfile(code, guild_id);
    let guildId = guild_id;
    if (null != displayProfile) {
      guildId = displayProfile.guildId;
    }
    const obj2 = NicknameUtilsDefault;
    const name = obj2.getName(guildId, id, user);
    const tmp14Result = renderer_EmbedUtils;
    const assetUriForEmbed = tmp14Result.getAssetUriForEmbed(user.getAvatarSource(guildId));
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
        const IgnoreProfileSpeedbumpDisabled = tmp14(5013).IgnoreProfileSpeedbumpDisabled;
        tmp8 = null;
      }
    } else {
      tmp8 = null;
    }
    if (null != tmp8) {
      obj4 = { type: "restricted", speedBumpType: tmp8, displayName: name, avatarUri: assetUriForEmbed };
      const obj = { type: "restricted", speedBumpType: tmp8, displayName: name, avatarUri: assetUriForEmbed };
    } else {
      const tmp14Result3 = NativeChatCapabilities;
      if (tmp14Result3.nativeChatSupportsUserProfileEmbed()) {
        const obj3 = { type: "native_card", title: name, avatarUri: tmp14Result4.getAssetUriForEmbed(user.getAvatarSource(guild_id, false, 80)), bannerUri: bannerURL, bannerColor: primaryColor };
        bannerURL = undefined;
        tmp14Result4 = renderer_EmbedUtils;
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
          primaryColor = closure_8;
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
let closure_6 = { type: "loading" };
let closure_7 = { type: "hidden" };
let closure_8 = ColorUtils.hex2int(nativeDefault.unsafe_rawColors.PRIMARY_800);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileEmbedCard.tsx");

export { readUserProfileEmbedCard };
export function userProfileEmbedCardKey(nextResult, guild_id, id) {
  let bannerUri;
  let type;
  const tmp = readUserProfileEmbedCard(nextResult, guild_id, id);
  if ("restricted" === tmp.type) {
    const items = [, , , ];
    ({ type: arr3[0], speedBumpType: arr3[1], displayName: arr3[2], avatarUri: arr3[3] } = tmp);
    type = items.join("\0");
  } else if ("native_card" === tmp.type) {
    const items1 = [, , , , ];
    ({ type: arr2[0], title: arr2[1], avatarUri: arr2[2], bannerUri } = tmp);
    if (bannerUri == null) {
      bannerUri = "";
    }
    items1[3] = bannerUri;
    const _String2 = String;
    items1[4] = String(tmp.bannerColor);
    type = items1.join("\0");
  } else if ("card" !== tmp.type) {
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
