// Module ID: 14835
// Function ID: 14836
// Name: UserProfileEmbed
// Dependencies: [12848, 5819, 8377, 1113, 8350, 1089, 11788, 11787, 2]
// Exports: createUserProfileEmbed

// Module 14835 (UserProfileEmbed)
import utils_ColorUtils from "utils/ColorUtils" /* 1089 */;
import intl10 from "intl" /* 1113 */;
import Constants from "Constants" /* 5819 */;
import react_native from "react-native" /* 8350 */;
import getEmbedThemeColorsDefault from "getEmbedThemeColors" /* 8377 */;
import UserProfileEmbedCard from "UserProfileEmbedCard" /* 11787 */;
import UserProfileEmbedRenderingMobileExperiment from "UserProfileEmbedRenderingMobileExperiment" /* 11788 */;
import CodedLinksConstants from "CodedLinksConstants" /* 12848 */;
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
  let intl;
  let intl4;
  let intl6;
  let intl8;
  let isPrivate;
  let obj4;
  let processColorOrThrow;
  let pronouns;
  let prop;
  let speedBumpType;
  let str3;
  let str4;
  let str6;
  let title2;
  let tmpResult4;
  let username;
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
      const tmp29 = getEmbedThemeColorsDefault(arg2);
      const colors3 = tmp29.colors;
      const baseColors2 = tmp29.baseColors;
      const obj2 = { headerText: str6.toUpperCase(), resolvingGradientEnd: null, resolvingGradientStart: null, type: InviteTypes.GUILD };
      const intl9 = tmp(1113).intl;
      ({ resolvingGradientEnd: obj9.resolvingGradientEnd, resolvingGradientStart: obj9.resolvingGradientStart } = colors3);
      str6 = intl9.string(intl10.t.ZTNur7);
      const merged = Object.assign(baseColors2);
      return obj2;
    } else if ("hidden" === type) {
      return null;
    } else if ("restricted" === type) {
      ({ speedBumpType, displayName, avatarUri: avatarUri3 } = userProfileEmbedCard);
      const tmp23 = getEmbedThemeColorsDefault(arg2);
      const colors2 = tmp23.colors;
      const obj3 = { thumbnailCornerRadius: 25, thumbnailUrl: avatarUri3, headerText: str4.toUpperCase(), titleText: intl6.string(intl10.t.b33pLD), titleColor: colors2.titleColor, subtitle: formatToPlainString(prop, obj4), subtitleColor: colors2.subtitleColor, acceptLabelText: intl8.string(intl10.t.iXAna6), canBeAccepted: true, embedCanBeTapped: true, type: InviteTypes.GUILD };
      const merged1 = Object.assign(tmp23.baseColors);
      const intl5 = tmp(1113).intl;
      str4 = intl5.string(intl10.t.JxM9jQ);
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
      ({ username, pronouns } = userProfileEmbedCard);
      ({ title: title2, avatarUri: avatarUri2, isPrivate } = userProfileEmbedCard);
      ({ colors, baseColors } = getEmbedThemeColorsDefault(arg2));
      let formatToPlainStringResult = username;
      getEmbedThemeColorsDefault(arg2);
      if ("" !== pronouns) {
        const intl2 = tmp(1113).intl;
        const obj5 = { username, pronouns };
        formatToPlainStringResult = intl2.formatToPlainString(tmp(1113).t["lD2bO/"], obj5);
      }
      const obj8 = { thumbnailCornerRadius: 25, thumbnailUrl: avatarUri2, headerText: str3.toUpperCase(), titleText: title2, titleColor: colors.titleColor, subtitle: formatToPlainStringResult, subtitleColor: colors.subtitleColor, acceptLabelText: intl4.string(intl10.t.iXAna6), canBeAccepted: true, embedCanBeTapped: true, type: InviteTypes.GUILD };
      const merged2 = Object.assign(baseColors);
      const intl3 = tmp(1113).intl;
      const string = intl3.string;
      const t = tmp(1113).t;
      str3 = string(isPrivate ? t.KPnd2O : t.JxM9jQ);
      intl4 = tmp(1113).intl;
      ({ acceptLabelGreenColor: obj6.acceptLabelColor, acceptLabelGreenBackgroundColor: obj6.acceptLabelBackgroundColor } = colors);
      return obj8;
    } else if ("native_card" === type) {
      const title = userProfileEmbedCard.title;
      const obj16 = { headerText: null, type: null, extendedType: CodedLinkExtendedType.USER_PROFILE_EMBED, embedCanBeTapped: true, displayName: title, displayNameStyles, avatarUrl: avatarUri, bannerUrl: bannerUri, bannerColor: processColorOrThrow(tmpResult4.int2hex(bannerColor)), accessibilityLabel: intl.formatToPlainString(intl10.t["8yRya1"], obj17) };
      ({ displayNameStyles, avatarUri, bannerUri, bannerColor } = userProfileEmbedCard);
      const merged3 = Object.assign(getEmbedThemeColorsDefault(arg2).baseColors);
      processColorOrThrow = react_native.processColorOrThrow;
      react_native;
      tmpResult4 = utils_ColorUtils;
      intl = tmp(1113).intl;
      return obj16;
    }
  } else {
    return null;
  }
}
