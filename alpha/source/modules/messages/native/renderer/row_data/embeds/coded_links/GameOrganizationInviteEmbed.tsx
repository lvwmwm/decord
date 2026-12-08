// Module ID: 14850
// Function ID: 14851
// Name: GameOrganizationInviteEmbed
// Dependencies: [11497, 5060, 12858, 11498, 5822, 8384, 1113, 2680, 8357, 575, 8386, 7398, 11503, 11504, 11505, 12102, 6707, 5186, 2]
// Exports: createGameOrganizationInviteEmbed

// Module 14850 (GameOrganizationInviteEmbed)
import nativeDefault from "native" /* 575 */;
import intl7 from "intl" /* 1113 */;
import _modDef2680 from "module_2680" /* 2680 */;
import ColorUtils from "ColorUtils" /* 5186 */;
import Constants from "Constants" /* 5822 */;
import AssetRegistryDefault from "AssetRegistry" /* 6707 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 7398 */;
import react_native from "react-native" /* 8357 */;
import getEmbedThemeColorsDefault from "getEmbedThemeColors" /* 8384 */;
import renderer_EmbedUtils from "renderer/EmbedUtils" /* 8386 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11498 */;
import getGameOrganizationInviteCtaStateDefault from "getGameOrganizationInviteCtaState" /* 11503 */;
import canGoToGameOrganizationGuildDefault from "canGoToGameOrganizationGuild" /* 11504 */;
import isGameOrganizationFullDefault from "isGameOrganizationFull" /* 11505 */;
import CodedLinksConstants from "CodedLinksConstants" /* 12858 */;
import GameOrganizationInviteStore from "GameOrganizationInviteStore" /* 11497 */;
import GuildStore from "GuildStore" /* 5060 */;
import size from "module_2" /* 2 */;

const CodedLinkExtendedType = CodedLinksConstants.CodedLinkExtendedType;
const constants = GameOrganizationInviteConstants.GameOrganizationInviteStates;
const InviteTypes = Constants.InviteTypes;
const result = size.fileFinishedImporting("modules/messages/native/renderer/row_data/embeds/coded_links/GameOrganizationInviteEmbed.tsx");

export function createGameOrganizationInviteEmbed(code, theme, id1) {
  let accepted;
  let application;
  let description;
  let displayNoun;
  let formatToPlainString;
  let formatToPlainStringResult;
  let iconUrl;
  let iconUrl2;
  let internal3;
  let intl2;
  let intl3;
  let intl4;
  let inviterId;
  let items;
  let maxMembers;
  let memberCount;
  let obj7;
  let obj9;
  let organization;
  let processColorOrThrow;
  let prop;
  let str;
  let tmp24Result;
  let tmpResult2;
  const tmp3 = getEmbedThemeColorsDefault(theme);
  const colors = tmp3.colors;
  const baseColors = tmp3.baseColors;
  const invite = GameOrganizationInviteStore.getInvite(code);
  const obj3 = { extendedType: CodedLinkExtendedType.GAME_ORGANIZATION_INVITE, type: InviteTypes.GUILD };
  const merged = Object.assign(baseColors);
  ({ titleColor: obj2.titleColor, bodyTextColor: obj2.bodyTextColor } = colors);
  const obj = GameOrganizationInviteStore;
  if (null != invite) {
    if (invite.state !== constants.RESOLVING) {
      if (invite.state === tmp15.ERROR) {
        const obj4 = { headerText: intl2.formatToPlainString(_modDef2680["jKi+kc"], { displayNoun: "other" }), titleText: intl3.string(_modDef2680["2/aTr2"]), subtitle: intl4.formatToPlainString(_modDef2680["L/fHgw"], { displayNoun: "other" }), titleColor: processColorOrThrow(internal3.resolveSemanticColor(theme, nativeDefault.colors.TEXT_FEEDBACK_CRITICAL)), showInvalidIcon: true, invalidIconUrl: obj7.getAssetUriForEmbed(AssetRegistryDefault2), embedCanBeTapped: false, canBeAccepted: false };
        const merged1 = Object.assign(obj3);
        intl2 = intl7.intl;
        intl3 = intl7.intl;
        intl4 = intl7.intl;
        processColorOrThrow = react_native.processColorOrThrow;
        react_native;
        internal3 = tmp(575).internal;
        obj7 = renderer_EmbedUtils;
        return obj4;
      } else {
        ({ organization, application, displayNoun } = invite);
        ({ memberCount, maxMembers } = organization);
        ({ accepted, inviterId } = invite);
        const obj5 = { accepted, isInviter: id1 === inviterId, canGoToGuild: tmpResult2(invite, id1, null != GuildStore.getGuild(invite.guildId)), displayNoun, isGameOrganizationFull: isGameOrganizationFullDefault(organization) };
        const tmpResult = getGameOrganizationInviteCtaStateDefault;
        tmpResult2 = canGoToGameOrganizationGuildDefault;
        const obj6 = { headerText: formatToPlainString(prop, obj9), thumbnailUrl: iconUrl, thumbnailBackgroundColor: colors.thumbnailBackgroundColor, gameIconUrl: iconUrl2, memberCountText: formatToPlainStringResult, memberCountIconUrl: tmp24Result.getAssetUriForEmbed(AssetRegistryDefault), bodyText: description, gradientColors: items, isCtaLoading: obj.isJoinFlowPending(code) };
        const tmpResultResult = tmpResult(obj5);
        const merged2 = Object.assign(obj3);
        const intl6 = intl7.intl;
        formatToPlainString = intl6.formatToPlainString;
        prop = tmp(2680)["jKi+kc"];
        if (displayNoun == null) {
          displayNoun = "other";
        }
        obj9 = { displayNoun };
        ({ name: obj10.titleText, iconUrl } = organization);
        if (iconUrl == null) {
          iconUrl = tmp(12102);
        }
        ({ name: obj10.gameName, iconUrl: iconUrl2 } = application);
        formatToPlainStringResult = undefined;
        if (null != memberCount) {
          if (null != maxMembers) {
            const intl = tmp24(1113).intl;
            const obj17 = { count: memberCount, max: maxMembers };
            formatToPlainStringResult = intl.formatToPlainString(tmp(2680).VuENGl, obj17);
          }
        }
        description = organization.description;
        tmp24Result = renderer_EmbedUtils;
        const hexToRgba = ColorUtils.hexToRgba;
        ColorUtils;
        const internal = tmp(575).internal;
        items = [hexToRgba(internal.resolveSemanticColor(theme, nativeDefault.colors.EXPRESSIVE_GRADIENT_PURPLE_START)), ];
        const hexToRgba2 = ColorUtils.hexToRgba;
        ColorUtils;
        const internal2 = tmp(575).internal;
        items[1] = hexToRgba2(internal2.resolveSemanticColor(theme, nativeDefault.colors.EXPRESSIVE_GRADIENT_PURPLE_END));
        ({ label: obj10.acceptLabelText, actionable: obj10.canBeAccepted, actionable: obj10.embedCanBeTapped } = tmpResultResult);
        return obj6;
      }
    }
  }
  const obj18 = { headerText: str.toUpperCase(), embedCanBeTapped: false, canBeAccepted: false };
  const merged3 = Object.assign(obj3);
  const intl5 = intl7.intl;
  ({ resolvingGradientStart: obj8.resolvingGradientStart, resolvingGradientEnd: obj8.resolvingGradientEnd } = colors);
  str = intl5.string(intl7.t["N/g9Z4"]);
  return obj18;
}
