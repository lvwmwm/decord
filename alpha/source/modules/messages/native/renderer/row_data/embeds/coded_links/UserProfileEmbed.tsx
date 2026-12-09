// Module ID: 14873
// Function ID: 14874
// Name: UserProfileEmbed
// Dependencies: [12884, 5836, 8399, 1113, 8373, 1089, 11830, 11829, 2]
// Exports: createUserProfileEmbed

// Module 14873 (UserProfileEmbed)
import utils_ColorUtils from "utils/ColorUtils" /* 1089 */;
import intl10 from "intl" /* 1113 */;
import Constants from "Constants" /* 5836 */;
import react_native from "react-native" /* 8373 */;
import getEmbedThemeColorsDefault from "getEmbedThemeColors" /* 8399 */;
import UserProfileEmbedCard from "UserProfileEmbedCard" /* 11829 */;
import UserProfileEmbedRenderingMobileExperiment from "UserProfileEmbedRenderingMobileExperiment" /* 11830 */;
import CodedLinksConstants from "CodedLinksConstants" /* 12884 */;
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
  let intl4;
  let intl6;
  let intl8;
  let isPrivate;
  let items;
  let obj4;
  let processColorOrThrow;
  let pronouns;
  let pronouns2;
  let prop;
  let speedBumpType;
  let str6;
  let str7;
  let str9;
  let title;
  let title2;
  let tmpResult4;
  let username;
  let username2;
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
      const tmp32 = getEmbedThemeColorsDefault(arg2);
      const colors3 = tmp32.colors;
      const baseColors2 = tmp32.baseColors;
      const obj2 = { headerText: str9.toUpperCase(), resolvingGradientEnd: null, resolvingGradientStart: null, type: InviteTypes.GUILD };
      const intl9 = tmp(1113).intl;
      ({ resolvingGradientEnd: obj9.resolvingGradientEnd, resolvingGradientStart: obj9.resolvingGradientStart } = colors3);
      str9 = intl9.string(intl10.t.ZTNur7);
      const merged = Object.assign(baseColors2);
      return obj2;
    } else if ("hidden" === type) {
      return null;
    } else if ("restricted" === type) {
      ({ speedBumpType, displayName, avatarUri: avatarUri3 } = userProfileEmbedCard);
      const tmp26 = getEmbedThemeColorsDefault(arg2);
      const colors2 = tmp26.colors;
      const obj3 = { thumbnailCornerRadius: 25, thumbnailUrl: avatarUri3, headerText: str7.toUpperCase(), titleText: intl6.string(intl10.t.b33pLD), titleColor: colors2.titleColor, subtitle: formatToPlainString(prop, obj4), subtitleColor: colors2.subtitleColor, acceptLabelText: intl8.string(intl10.t.iXAna6), canBeAccepted: true, embedCanBeTapped: true, type: InviteTypes.GUILD };
      const merged1 = Object.assign(tmp26.baseColors);
      const intl5 = tmp(1113).intl;
      str7 = intl5.string(intl10.t.JxM9jQ);
      intl6 = tmp(1113).intl;
      const intl7 = tmp(1113).intl;
      formatToPlainString = intl7.formatToPlainString;
      if ("block" === speedBumpType) {
        prop = tmp(1113).t["8F+WNz"];
      } else {
        prop = tmp(1113).t["/cZp5s"];
      }
      obj4 = { username: displayName };
      intl8 = tmp(1113).intl;
      ({ acceptLabelGreenColor: obj7.acceptLabelColor, acceptLabelGreenBackgroundColor: obj7.acceptLabelBackgroundColor } = colors2);
      return obj3;
    } else if ("card" === type) {
      ({ username: username2, pronouns: pronouns2 } = userProfileEmbedCard);
      ({ title: title2, avatarUri: avatarUri2, isPrivate } = userProfileEmbedCard);
      ({ colors, baseColors } = getEmbedThemeColorsDefault(arg2));
      let formatToPlainStringResult = username2;
      getEmbedThemeColorsDefault(arg2);
      if ("" !== pronouns2) {
        const intl2 = tmp(1113).intl;
        const obj5 = { username: username2, pronouns: pronouns2 };
        formatToPlainStringResult = intl2.formatToPlainString(tmp(1113).t["lD2bO/"], obj5);
      }
      const obj8 = { thumbnailCornerRadius: 25, thumbnailUrl: avatarUri2, headerText: str6.toUpperCase(), titleText: title2, titleColor: colors.titleColor, subtitle: formatToPlainStringResult, subtitleColor: colors.subtitleColor, acceptLabelText: intl4.string(intl10.t.iXAna6), canBeAccepted: true, embedCanBeTapped: true, type: InviteTypes.GUILD };
      const merged2 = Object.assign(baseColors);
      const intl3 = tmp(1113).intl;
      const string = intl3.string;
      const t = tmp(1113).t;
      str6 = string(isPrivate ? t.KPnd2O : t.JxM9jQ);
      intl4 = tmp(1113).intl;
      ({ acceptLabelGreenColor: obj6.acceptLabelColor, acceptLabelGreenBackgroundColor: obj6.acceptLabelBackgroundColor } = colors);
      return obj8;
    } else if ("native_card" === type) {
      ({ title, username, pronouns } = userProfileEmbedCard);
      const obj16 = { headerText: null, type: null, extendedType: CodedLinkExtendedType.USER_PROFILE_EMBED, embedCanBeTapped: true, displayName: title, displayNameStyles, username, pronouns, avatarUrl: avatarUri, bannerUrl: bannerUri, bannerColor: processColorOrThrow(tmpResult4.int2hex(bannerColor)), accessibilityLabel: items.join(", ") };
      ({ displayNameStyles, avatarUri, bannerUri, bannerColor } = userProfileEmbedCard);
      const merged3 = Object.assign(getEmbedThemeColorsDefault(arg2).baseColors);
      processColorOrThrow = react_native.processColorOrThrow;
      react_native;
      tmpResult4 = utils_ColorUtils;
      const intl = tmp(1113).intl;
      const obj17 = { name: title };
      items = [intl.formatToPlainString(intl10.t["8yRya1"], obj17)];
      const tmp15 = null != username && "" !== username;
      if (tmp15) {
        items.push(username);
      }
      if ("" !== pronouns) {
        items.push(pronouns);
      }
      return obj16;
    }
  } else {
    return null;
  }
}
