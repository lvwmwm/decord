// Module ID: 11880
// Function ID: 11881
// Name: UserProfileEmbedCard
// Dependencies: [5243, 8632, 5109, 5154, 5184, 6097, 1389, 7847, 1089, 575, 5066, 8790, 11881, 11882, 11883, 8442, 11884, 11885, 8469, 5297, 8804, 5857, 8674, 2]
// Exports: userProfileEmbedCardKey

// Module 11880 (UserProfileEmbedCard)
import nativeDefault from "native" /* 575 */;
import UserUtilsDefault from "UserUtils" /* 5297 */;
import NicknameUtilsDefault from "NicknameUtils" /* 5857 */;
import renderer_EmbedUtils from "renderer/EmbedUtils" /* 8442 */;
import createDisplayNameStylesMobile from "createDisplayNameStylesMobile" /* 8469 */;
import NativeChatCapabilities from "NativeChatCapabilities" /* 8674 */;
import UserProfileGradientUtils from "UserProfileGradientUtils" /* 8790 */;
import useDisplayProfile from "useDisplayProfile" /* 8804 */;
import useIsUserProfileObfuscated from "useIsUserProfileObfuscated" /* 11881 */;
import useShouldShowMutualInfo from "useShouldShowMutualInfo" /* 11882 */;
import useUserProfileMutuals from "useUserProfileMutuals" /* 11883 */;
import AccessibilityStore from "AccessibilityStore" /* 5243 */;
import UserAffinitiesV2Store from "UserAffinitiesV2Store" /* 8632 */;
import GuildRecord from "GuildRecord" /* 5109 */;
import GuildMemberStore from "GuildMemberStore" /* 5154 */;
import RelationshipStore from "RelationshipStore" /* 5184 */;
import SortedGuildStore from "SortedGuildStore" /* 6097 */;
import UserStore from "UserStore" /* 1389 */;
import UserProfileStore from "UserProfileStore" /* 7847 */;
import ColorUtils_mod from "utils/ColorUtils" /* 1089 */;
import size from "module_2" /* 2 */;

let guild;

let hasOwnProperty;
let metroRequire;
function readUserProfileEmbedCard(code, guild_id, id) {
  let _private;
  let bannerURL;
  let int2hslResult;
  let primaryColor;
  let str2;
  let str3;
  let substr1;
  let tmp21;
  let tmp29;
  let tmp32Result11;
  let tmp32Result12;
  let userTag;
  let obj = UserStore;
  let user = UserStore.getUser(code);
  if (null == user) {
    const isFetchingProfileResult = UserProfileStore.isFetchingProfile(code, guild_id);
    const tmp31 = !isFetchingProfileResult && null != UserProfileStore.getUserProfile(code);
    return tmp31 ? closure_13 : closure_12;
  } else {
    let tmp7;
    let obj7;
    const obj18 = useDisplayProfile;
    const displayProfile = obj18.getDisplayProfile(code, guild_id);
    let guildId = guild_id;
    if (null != displayProfile) {
      guildId = displayProfile.guildId;
    }
    const obj3 = NicknameUtilsDefault;
    const name = obj3.getName(guild_id, id, user);
    const tmp32Result = renderer_EmbedUtils;
    let assetUriForEmbed = tmp32Result.getAssetUriForEmbed(user.getAvatarSource(guildId));
    const isBlockedResult = RelationshipStore.isBlocked(code);
    const isIgnoredResult = RelationshipStore.isIgnored(code);
    if (isBlockedResult) {
      if (!isIgnoredResult) {
        let str = "ignore";
        if (isBlockedResult) {
          str = "block";
        }
        tmp7 = str;
      } else {
        const IgnoreProfileSpeedbumpDisabled = tmp32(5066).IgnoreProfileSpeedbumpDisabled;
        tmp7 = null;
      }
    } else {
      tmp7 = null;
    }
    if (null != tmp7) {
      let obj2 = { type: "restricted", speedBumpType: tmp7, displayName: name, avatarUri: assetUriForEmbed };
      obj7 = obj2;
    } else {
      const tmp32Result10 = NativeChatCapabilities;
      if (tmp32Result10.nativeChatSupportsUserProfileEmbed()) {
        let member = null;
        if (null != guild_id) {
          member = GuildMemberStore.getMember(guild_id, user.id);
        }
        const obj4 = { type: "native_card", title: name, displayNameStyles: tmp32Result11.createDisplayNameStylesMobile(user, member), username: userTag, pronouns: str3, avatarUri: tmp32Result12.getAssetUriForEmbed(user.getAvatarSource(guild_id, false, 80)), bannerUri: bannerURL, viewProfileButtonColor: int2hslResult, bannerColor: primaryColor, mutuals: tmp21 };
        userTag = null;
        tmp32Result11 = createDisplayNameStylesMobile;
        if (!user.isProvisional) {
          const tmp2Result = UserUtilsDefault;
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
        tmp32Result12 = renderer_EmbedUtils;
        if (displayProfile != null) {
          bannerURL = displayProfile.getBannerURL({ canAnimate: false, size: 600 });
        }
        if (bannerURL == null) {
          bannerURL = null;
        }
        let canEditThemes;
        if (displayProfile != null) {
          canEditThemes = displayProfile.canEditThemes;
        }
        int2hslResult = null;
        if (true === canEditThemes) {
          const themeColors = displayProfile.themeColors;
          let first;
          const calculateButtonColor = UserProfileGradientUtils.calculateButtonColor;
          UserProfileGradientUtils;
          if (themeColors != null) {
            first = themeColors[0];
          }
          if (first == null) {
            first = closure_14;
          }
          let saturation = null;
          const calculateButtonColorResult = calculateButtonColor(first);
          const int2hsl = ColorUtils.int2hsl;
          ColorUtils;
          if (AccessibilityStore.desaturateUserColors) {
            saturation = AccessibilityStore.saturation;
          }
          int2hslResult = int2hsl(calculateButtonColorResult, false, saturation);
        }
        primaryColor = undefined;
        if (displayProfile != null) {
          primaryColor = displayProfile.primaryColor;
        }
        if (primaryColor == null) {
          primaryColor = closure_15;
        }
        tmp21 = null;
        if (!user.isNonUserBot()) {
          tmp21 = null;
          if (!RelationshipStore.isBlocked(user.id)) {
            tmp21 = null;
            if (!RelationshipStore.isIgnored(user.id)) {
              const tmp32Result15 = useIsUserProfileObfuscated;
              const isUserProfileObfuscated = tmp32Result15.getIsUserProfileObfuscated(user, UserProfileStore.getUserProfile(user.id));
              const getShouldShowMutualInfo = useShouldShowMutualInfo.getShouldShowMutualInfo;
              useShouldShowMutualInfo;
              const currentUser = obj.getCurrentUser();
              id = undefined;
              if (currentUser != null) {
                id = currentUser.id;
              }
              tmp21 = null;
              if (getShouldShowMutualInfo(user, id, isUserProfileObfuscated)) {
                let items;
                if (user.bot) {
                  items = [];
                } else {
                  items = obj12.getMutualFriends(user.id);
                }
                const mutualGuilds = obj12.getMutualGuilds(user.id);
                tmp21 = null;
                if (null != items) {
                  tmp21 = null;
                  if (null != mutualGuilds) {
                    if (0 !== items.length) {
                      let items1;
                      if (items.length > 0) {
                        items1 = [];
                      } else {
                        const tmp32Result17 = useUserProfileMutuals;
                        const sortMutualGuildsResult = tmp32Result17.sortMutualGuilds(mutualGuilds, SortedGuildStore.getFlattenedGuildIds());
                        const substr = sortMutualGuildsResult.slice(0, 3);
                        items1 = substr.map((guild) => {
                          guild = guild.guild;
                          let assetUriForEmbed = null;
                          if (null != guild.icon) {
                            const obj = renderer_EmbedUtils;
                            assetUriForEmbed = obj.getAssetUriForEmbed(closure_1_6(guild, 16));
                          }
                          const obj2 = { iconUrl: assetUriForEmbed, acronym: closure_1_5(guild) };
                          return obj2;
                        });
                      }
                      let tmp27 = null;
                      if (items.length > 0) {
                        tmp27 = tmp2(11884)(items.length);
                      }
                      const obj6 = {
                        mutualFriendsLabel: tmp27,
                        mutualFriendAvatarUrls: substr1.map((user) => {
                                              user = user.user;
                                              const obj = renderer_EmbedUtils;
                                              return obj.getAssetUriForEmbed(user.getAvatarSource(undefined, false, 16));
                                            }),
                        mutualGuildsLabel: tmp29,
                        mutualGuildIcons: items1
                      };
                      const tmp32Result18 = useUserProfileMutuals;
                      const sortMutualFriendsResult = tmp32Result18.sortMutualFriends(items, UserAffinitiesV2Store.getUserAffinitiesMap());
                      substr1 = sortMutualFriendsResult.slice(0, 3);
                      tmp29 = null;
                      if (mutualGuilds.length > 0) {
                        tmp29 = tmp2(11885)(mutualGuilds.length);
                      }
                      tmp21 = obj6;
                    } else {
                      tmp21 = null;
                    }
                  }
                }
              }
            }
          }
        }
        obj7 = obj4;
      } else {
        obj7 = { type: "card", title: name, username: user.username, pronouns: str2, avatarUri: assetUriForEmbed, isPrivate: true === _private };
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
    return obj7;
  }
}
({ getGuildAcronym: hasOwnProperty, getGuildIconSource: metroRequire } = GuildRecord);
let closure_12 = { type: "loading" };
let closure_13 = { type: "hidden" };
let ColorUtils = ColorUtils_mod;
let closure_14 = ColorUtils.hex2int(nativeDefault.unsafe_rawColors.PRIMARY_530);
ColorUtils = ColorUtils_mod;
let closure_15 = ColorUtils.hex2int(nativeDefault.unsafe_rawColors.PRIMARY_800);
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
    const items1 = [, , , , , , , , , ];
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
    let str5 = tmp.viewProfileButtonColor;
    if (str5 == null) {
      str5 = "";
    }
    items1[7] = str5;
    const _String3 = String;
    items1[8] = String(tmp.bannerColor);
    const _JSON = JSON;
    items1[9] = JSON.stringify(tmp.mutuals);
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
