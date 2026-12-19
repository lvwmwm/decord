// Module ID: 15185
// Function ID: 15186
// Name: UserProfileEmbed
// Dependencies: [13261, 5939, 8518, 1114, 8492, 1089, 12163, 12156, 2]
// Exports: createUserProfileEmbed

// Module 15185 (UserProfileEmbed)
import utils_ColorUtils from "utils/ColorUtils" /* 1089 */;
import intl11 from "intl" /* 1114 */;
import Constants from "Constants" /* 5939 */;
import react_native from "react-native" /* 8492 */;
import getEmbedThemeColorsDefault from "getEmbedThemeColors" /* 8518 */;
import UserProfileEmbedCard from "UserProfileEmbedCard" /* 12156 */;
import UserProfileEmbedRenderingMobileExperiment from "UserProfileEmbedRenderingMobileExperiment" /* 12163 */;
import CodedLinksConstants from "CodedLinksConstants" /* 13261 */;
import size from "module_2" /* 2 */;

const CodedLinkExtendedType = CodedLinksConstants.CodedLinkExtendedType;
const InviteTypes = Constants.InviteTypes;
const result = size.fileFinishedImporting("modules/messages/native/renderer/row_data/embeds/coded_links/UserProfileEmbed.tsx");

export function createUserProfileEmbed(code, guild_id, arg2) {
  let avatarUri;
  let avatarUri2;
  let avatarUri3;
  let bannerColor;
  let bannerUri;
  let baseColors;
  let colors;
  let displayName;
  let displayNameStyles;
  let formatToPlainString;
  let frame;
  let intl;
  let intl5;
  let intl7;
  let intl9;
  let isPrivate;
  let items;
  let mutuals;
  let obj4;
  let processColorOrThrow;
  let processColorOrThrowResult;
  let pronouns;
  let pronouns2;
  let prop;
  let speedBumpType;
  let str6;
  let str7;
  let str9;
  let title;
  let title2;
  let tmpResult6;
  let username;
  let username2;
  let viewProfileButtonColor;
  const obj = UserProfileEmbedRenderingMobileExperiment;
  if (obj.getIsUserProfileEmbedRenderingMobileEnabled("UserProfileEmbed")) {
    guild_id = undefined;
    const readUserProfileEmbedCard = UserProfileEmbedCard.readUserProfileEmbedCard;
    UserProfileEmbedCard;
    if (guild_id != null) {
      guild_id = guild_id.guild_id;
    }
    let id;
    if (guild_id != null) {
      id = guild_id.id;
    }
    const userProfileEmbedCard = readUserProfileEmbedCard(code, guild_id, id);
    const type = userProfileEmbedCard.type;
    if ("loading" === type) {
      const tmp37 = getEmbedThemeColorsDefault(arg2);
      const colors3 = tmp37.colors;
      const baseColors2 = tmp37.baseColors;
      const obj2 = { headerText: str9.toUpperCase(), resolvingGradientEnd: null, resolvingGradientStart: null, type: InviteTypes.GUILD };
      const intl10 = tmp(1114).intl;
      ({ resolvingGradientEnd: obj10.resolvingGradientEnd, resolvingGradientStart: obj10.resolvingGradientStart } = colors3);
      str9 = intl10.string(intl11.t.ZTNur7);
      const merged = Object.assign(baseColors2);
      return obj2;
    } else if ("hidden" === type) {
      return null;
    } else if ("restricted" === type) {
      ({ speedBumpType, displayName, avatarUri: avatarUri3 } = userProfileEmbedCard);
      const tmp31 = getEmbedThemeColorsDefault(arg2);
      const colors2 = tmp31.colors;
      const obj3 = { thumbnailCornerRadius: 25, thumbnailUrl: avatarUri3, headerText: str7.toUpperCase(), titleText: intl7.string(intl11.t.b33pLD), titleColor: colors2.titleColor, subtitle: formatToPlainString(prop, obj4), subtitleColor: colors2.subtitleColor, acceptLabelText: intl9.string(intl11.t.iXAna6), canBeAccepted: true, embedCanBeTapped: true, type: InviteTypes.GUILD };
      const merged1 = Object.assign(tmp31.baseColors);
      const intl6 = tmp(1114).intl;
      str7 = intl6.string(intl11.t.JxM9jQ);
      intl7 = tmp(1114).intl;
      const intl8 = tmp(1114).intl;
      formatToPlainString = intl8.formatToPlainString;
      if ("block" === speedBumpType) {
        prop = tmp(1114).t["8F+WNz"];
      } else {
        prop = tmp(1114).t["/cZp5s"];
      }
      obj4 = { username: displayName };
      intl9 = tmp(1114).intl;
      ({ acceptLabelGreenColor: obj8.acceptLabelColor, acceptLabelGreenBackgroundColor: obj8.acceptLabelBackgroundColor } = colors2);
      return obj3;
    } else if ("card" === type) {
      ({ username: username2, pronouns: pronouns2 } = userProfileEmbedCard);
      ({ title: title2, avatarUri: avatarUri2, isPrivate } = userProfileEmbedCard);
      ({ colors, baseColors } = getEmbedThemeColorsDefault(arg2));
      let formatToPlainStringResult = username2;
      getEmbedThemeColorsDefault(arg2);
      if ("" !== pronouns2) {
        const intl3 = tmp(1114).intl;
        const obj5 = { username: username2, pronouns: pronouns2 };
        formatToPlainStringResult = intl3.formatToPlainString(tmp(1114).t["lD2bO/"], obj5);
      }
      const obj6 = { thumbnailCornerRadius: 25, thumbnailUrl: avatarUri2, headerText: str6.toUpperCase(), titleText: title2, titleColor: colors.titleColor, subtitle: formatToPlainStringResult, subtitleColor: colors.subtitleColor, acceptLabelText: intl5.string(intl11.t.iXAna6), canBeAccepted: true, embedCanBeTapped: true, type: InviteTypes.GUILD };
      const merged2 = Object.assign(baseColors);
      const intl4 = tmp(1114).intl;
      const string = intl4.string;
      const t = tmp(1114).t;
      str6 = string(isPrivate ? t.KPnd2O : t.JxM9jQ);
      intl5 = tmp(1114).intl;
      ({ acceptLabelGreenColor: obj7.acceptLabelColor, acceptLabelGreenBackgroundColor: obj7.acceptLabelBackgroundColor } = colors);
      return obj6;
    } else if ("native_card" === type) {
      ({ title, username, pronouns, viewProfileButtonColor, mutuals } = userProfileEmbedCard);
      const obj9 = { headerText: null, type: null, extendedType: CodedLinkExtendedType.USER_PROFILE_EMBED, embedCanBeTapped: true, acceptLabelText: intl.string(intl11.t.iXAna6), acceptLabelBackgroundColor: processColorOrThrowResult, displayName: title, displayNameStyles, username, pronouns, avatarUrl: avatarUri, bannerUrl: bannerUri, bannerColor: processColorOrThrow(tmpResult6.int2hex(bannerColor)), mutuals, frame, accessibilityLabel: items.join(", ") };
      ({ displayNameStyles, avatarUri, bannerUri, bannerColor, frame } = userProfileEmbedCard);
      const merged3 = Object.assign(getEmbedThemeColorsDefault(arg2).baseColors);
      intl = tmp(1114).intl;
      processColorOrThrowResult = undefined;
      if (null != viewProfileButtonColor) {
        const tmpResult4 = react_native;
        processColorOrThrowResult = tmpResult4.processColorOrThrow(viewProfileButtonColor);
      }
      processColorOrThrow = react_native.processColorOrThrow;
      react_native;
      tmpResult6 = utils_ColorUtils;
      const intl2 = tmp(1114).intl;
      const obj17 = { name: title };
      items = [intl2.formatToPlainString(intl11.t["8yRya1"], obj17)];
      const tmp16 = null != username && "" !== username;
      if (tmp16) {
        items.push(username);
      }
      if ("" !== pronouns) {
        items.push(pronouns);
      }
      let mutualFriendsLabel;
      if (mutuals != null) {
        mutualFriendsLabel = mutuals.mutualFriendsLabel;
      }
      if (null != mutualFriendsLabel) {
        items.push(mutuals.mutualFriendsLabel);
      }
      let mutualGuildsLabel;
      if (mutuals != null) {
        mutualGuildsLabel = mutuals.mutualGuildsLabel;
      }
      if (null != mutualGuildsLabel) {
        items.push(mutuals.mutualGuildsLabel);
      }
      return obj9;
    }
  } else {
    return null;
  }
}
