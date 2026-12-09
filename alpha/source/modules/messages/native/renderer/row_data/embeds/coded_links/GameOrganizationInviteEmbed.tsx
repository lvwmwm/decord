// Module ID: 14875
// Function ID: 14876
// Name: GameOrganizationInviteEmbed
// Dependencies: [11516, 11520, 5075, 12884, 11517, 5836, 8399, 1113, 2681, 8373, 575, 8401, 7412, 11523, 11524, 11525, 12137, 6721, 5201, 2]
// Exports: createGameOrganizationInviteEmbed

// Module 14875 (GameOrganizationInviteEmbed)
import nativeDefault from "native" /* 575 */;
import intl7 from "intl" /* 1113 */;
import _modDef2681 from "module_2681" /* 2681 */;
import ColorUtils from "ColorUtils" /* 5201 */;
import Constants from "Constants" /* 5836 */;
import AssetRegistryDefault from "AssetRegistry" /* 6721 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 7412 */;
import react_native from "react-native" /* 8373 */;
import getEmbedThemeColorsDefault from "getEmbedThemeColors" /* 8399 */;
import renderer_EmbedUtils from "renderer/EmbedUtils" /* 8401 */;
import getGameOrganizationInviteCtaStateDefault from "getGameOrganizationInviteCtaState" /* 11523 */;
import canGoToGameOrganizationGuildDefault from "canGoToGameOrganizationGuild" /* 11524 */;
import isGameOrganizationFullDefault from "isGameOrganizationFull" /* 11525 */;
import CodedLinksConstants from "CodedLinksConstants" /* 12884 */;
import GameOrganizationInviteStore from "GameOrganizationInviteStore" /* 11516 */;
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 11520 */;
import GuildStore from "GuildStore" /* 5075 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11517 */;
import size from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
const CodedLinkExtendedType = CodedLinksConstants.CodedLinkExtendedType;
({ GameOrganizationDisplayNouns: metroImportDefault, GameOrganizationInviteStates: metroImportAll } = GameOrganizationInviteConstants);
const InviteTypes = Constants.InviteTypes;
const result = size.fileFinishedImporting("modules/messages/native/renderer/row_data/embeds/coded_links/GameOrganizationInviteEmbed.tsx");

export function createGameOrganizationInviteEmbed(code, theme, id1) {
  let accepted;
  let application;
  let description;
  let formatToPlainStringResult;
  let iconUrl;
  let iconUrl2;
  let internal3;
  let intl2;
  let intl3;
  let intl4;
  let intl6;
  let inviterId;
  let items;
  let maxMembers;
  let memberCount;
  let obj12;
  let obj5;
  let obj6;
  let obj8;
  let organization;
  let processColorOrThrow;
  let str;
  let tmp26Result;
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
    if (invite.state !== metroImportAll.RESOLVING) {
      if (invite.state === tmp16.ERROR) {
        const obj4 = { headerText: intl2.formatToPlainString(_modDef2681["jKi+kc"], obj5), titleText: intl3.string(_modDef2681["2/aTr2"]), subtitle: intl4.formatToPlainString(_modDef2681["L/fHgw"], obj6), titleColor: processColorOrThrow(internal3.resolveSemanticColor(theme, nativeDefault.colors.TEXT_FEEDBACK_CRITICAL)), showInvalidIcon: true, invalidIconUrl: obj8.getAssetUriForEmbed(AssetRegistryDefault2), embedCanBeTapped: false, canBeAccepted: false };
        const merged1 = Object.assign(obj3);
        intl2 = intl7.intl;
        obj5 = { displayNoun: metroImportDefault.GUILD };
        intl3 = intl7.intl;
        intl4 = intl7.intl;
        obj6 = { displayNoun: metroImportDefault.GUILD };
        processColorOrThrow = react_native.processColorOrThrow;
        react_native;
        internal3 = tmp(575).internal;
        obj8 = renderer_EmbedUtils;
        return obj4;
      } else {
        ({ organization, application } = invite);
        ({ accepted, inviterId } = invite);
        const displayNoun = GameOrganizationApplicationConfigStore.getConfig(application.id).displayNoun;
        ({ memberCount, maxMembers } = organization);
        const obj7 = { accepted, isInviter: id1 === inviterId, canGoToGuild: tmpResult2(invite, id1, null != GuildStore.getGuild(invite.guildId)), displayNoun, isGameOrganizationFull: isGameOrganizationFullDefault(organization) };
        const tmpResult = getGameOrganizationInviteCtaStateDefault;
        tmpResult2 = canGoToGameOrganizationGuildDefault;
        const obj10 = { headerText: intl6.formatToPlainString(_modDef2681["jKi+kc"], obj12), thumbnailUrl: iconUrl, thumbnailBackgroundColor: colors.thumbnailBackgroundColor, gameIconUrl: iconUrl2, memberCountText: formatToPlainStringResult, memberCountIconUrl: tmp26Result.getAssetUriForEmbed(AssetRegistryDefault), bodyText: description, gradientColors: items, isCtaLoading: obj.isJoinFlowPending(code) };
        const tmpResultResult = tmpResult(obj7);
        const merged2 = Object.assign(obj3);
        intl6 = intl7.intl;
        obj12 = { displayNoun };
        ({ name: obj11.titleText, iconUrl } = organization);
        if (iconUrl == null) {
          iconUrl = tmp(12137);
        }
        ({ name: obj11.gameName, iconUrl: iconUrl2 } = application);
        formatToPlainStringResult = undefined;
        if (null != memberCount) {
          if (null != maxMembers) {
            const intl = tmp26(1113).intl;
            const obj21 = { count: memberCount, max: maxMembers };
            formatToPlainStringResult = intl.formatToPlainString(tmp(2681).VuENGl, obj21);
          }
        }
        description = organization.description;
        tmp26Result = renderer_EmbedUtils;
        const hexToRgba = ColorUtils.hexToRgba;
        ColorUtils;
        const internal = tmp(575).internal;
        items = [hexToRgba(internal.resolveSemanticColor(theme, nativeDefault.colors.EXPRESSIVE_GRADIENT_PURPLE_START)), ];
        const hexToRgba2 = ColorUtils.hexToRgba;
        ColorUtils;
        const internal2 = tmp(575).internal;
        items[1] = hexToRgba2(internal2.resolveSemanticColor(theme, nativeDefault.colors.EXPRESSIVE_GRADIENT_PURPLE_END));
        ({ label: obj11.acceptLabelText, actionable: obj11.canBeAccepted, actionable: obj11.embedCanBeTapped } = tmpResultResult);
        return obj10;
      }
    }
  }
  const obj22 = { headerText: str.toUpperCase(), embedCanBeTapped: false, canBeAccepted: false };
  const merged3 = Object.assign(obj3);
  const intl5 = intl7.intl;
  ({ resolvingGradientStart: obj9.resolvingGradientStart, resolvingGradientEnd: obj9.resolvingGradientEnd } = colors);
  str = intl5.string(intl7.t["N/g9Z4"]);
  return obj22;
}
