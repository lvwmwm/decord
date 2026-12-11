// Module ID: 14935
// Function ID: 14936
// Name: GameOrganizationInviteEmbed
// Dependencies: [11566, 11570, 11827, 5113, 12944, 11567, 5873, 8440, 1113, 2685, 8414, 575, 8442, 7451, 11573, 11574, 11575, 12197, 12191, 6760, 5239, 2]
// Exports: createGameOrganizationInviteEmbed

// Module 14935 (GameOrganizationInviteEmbed)
import nativeDefault from "native" /* 575 */;
import intl7 from "intl" /* 1113 */;
import _modDef2685 from "module_2685" /* 2685 */;
import ColorUtils from "ColorUtils" /* 5239 */;
import Constants from "Constants" /* 5873 */;
import AssetRegistryDefault from "AssetRegistry" /* 6760 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 7451 */;
import react_native from "react-native" /* 8414 */;
import getEmbedThemeColorsDefault from "getEmbedThemeColors" /* 8440 */;
import renderer_EmbedUtils from "renderer/EmbedUtils" /* 8442 */;
import getGameOrganizationInviteCtaStateDefault from "getGameOrganizationInviteCtaState" /* 11573 */;
import canGoToGameOrganizationGuildDefault from "canGoToGameOrganizationGuild" /* 11574 */;
import isGameOrganizationFullDefault from "isGameOrganizationFull" /* 11575 */;
import getGameOrganizationGameDisplay from "getGameOrganizationGameDisplay" /* 12191 */;
import CodedLinksConstants from "CodedLinksConstants" /* 12944 */;
import GameOrganizationInviteStore from "GameOrganizationInviteStore" /* 11566 */;
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 11570 */;
import GameOrganizationGameStore from "GameOrganizationGameStore" /* 11827 */;
import GuildStore from "GuildStore" /* 5113 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11567 */;
import size from "module_2" /* 2 */;

let c9;
let metroImportAll;
const CodedLinkExtendedType = CodedLinksConstants.CodedLinkExtendedType;
({ GameOrganizationDisplayNouns: metroImportAll, GameOrganizationInviteStates: c9 } = GameOrganizationInviteConstants);
const InviteTypes = Constants.InviteTypes;
const result = size.fileFinishedImporting("modules/messages/native/renderer/row_data/embeds/coded_links/GameOrganizationInviteEmbed.tsx");

export function createGameOrganizationInviteEmbed(code, theme, id1) {
  let accepted;
  let application;
  let description;
  let formatToPlainStringResult;
  let gameOrganizationGameIconURL;
  let iconUrl;
  let internal3;
  let intl2;
  let intl3;
  let intl4;
  let intl6;
  let inviterId;
  let items;
  let maxMembers;
  let memberCount;
  let obj10;
  let obj5;
  let obj6;
  let obj9;
  let organization;
  let processColorOrThrow;
  let str;
  let tmp29Result;
  let tmp29Result6;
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
    if (invite.state !== constants2.RESOLVING) {
      if (invite.state === tmp17.ERROR) {
        const obj4 = { headerText: intl2.formatToPlainString(_modDef2685["jKi+kc"], obj5), titleText: intl3.string(_modDef2685["2/aTr2"]), subtitle: intl4.formatToPlainString(_modDef2685["L/fHgw"], obj6), titleColor: processColorOrThrow(internal3.resolveSemanticColor(theme, nativeDefault.colors.TEXT_FEEDBACK_CRITICAL)), showInvalidIcon: true, invalidIconUrl: obj10.getAssetUriForEmbed(AssetRegistryDefault2), embedCanBeTapped: false, canBeAccepted: false };
        const merged1 = Object.assign(obj3);
        intl2 = intl7.intl;
        obj5 = { displayNoun: metroImportAll.GUILD };
        intl3 = intl7.intl;
        intl4 = intl7.intl;
        obj6 = { displayNoun: metroImportAll.GUILD };
        processColorOrThrow = react_native.processColorOrThrow;
        react_native;
        internal3 = tmp(575).internal;
        obj10 = renderer_EmbedUtils;
        return obj4;
      } else {
        ({ organization, application } = invite);
        ({ accepted, inviterId } = invite);
        const displayNoun = GameOrganizationApplicationConfigStore.getConfig(application.id).displayNoun;
        const game = GameOrganizationGameStore.getGame(application.id);
        ({ memberCount, maxMembers } = organization);
        const obj7 = { accepted, isInviter: id1 === inviterId, canGoToGuild: tmpResult2(invite, id1, null != GuildStore.getGuild(invite.guildId)), displayNoun, isGameOrganizationFull: isGameOrganizationFullDefault(organization) };
        const tmpResult = getGameOrganizationInviteCtaStateDefault;
        tmpResult2 = canGoToGameOrganizationGuildDefault;
        const obj8 = { headerText: intl6.formatToPlainString(_modDef2685["jKi+kc"], obj9), thumbnailUrl: iconUrl, thumbnailBackgroundColor: colors.thumbnailBackgroundColor, gameName: tmp29Result.getGameOrganizationGameName(application, game), gameIconUrl: gameOrganizationGameIconURL, memberCountText: formatToPlainStringResult, memberCountIconUrl: tmp29Result6.getAssetUriForEmbed(AssetRegistryDefault), bodyText: description, gradientColors: items, isCtaLoading: obj.isJoinFlowPending(code) };
        const tmpResultResult = tmpResult(obj7);
        const merged2 = Object.assign(obj3);
        intl6 = intl7.intl;
        obj9 = { displayNoun };
        ({ name: obj13.titleText, iconUrl } = organization);
        if (iconUrl == null) {
          iconUrl = tmp(12197);
        }
        tmp29Result = getGameOrganizationGameDisplay;
        const tmp29Result5 = getGameOrganizationGameDisplay;
        gameOrganizationGameIconURL = tmp29Result5.getGameOrganizationGameIconURL(application, game, 16);
        formatToPlainStringResult = undefined;
        if (null != memberCount) {
          if (null != maxMembers) {
            const intl = tmp29(1113).intl;
            const obj12 = { count: memberCount, max: maxMembers };
            formatToPlainStringResult = intl.formatToPlainString(tmp(2685).VuENGl, obj12);
          }
        }
        description = organization.description;
        tmp29Result6 = renderer_EmbedUtils;
        const hexToRgba = ColorUtils.hexToRgba;
        ColorUtils;
        const internal = tmp(575).internal;
        items = [hexToRgba(internal.resolveSemanticColor(theme, nativeDefault.colors.EXPRESSIVE_GRADIENT_PURPLE_START)), ];
        const hexToRgba2 = ColorUtils.hexToRgba;
        ColorUtils;
        const internal2 = tmp(575).internal;
        items[1] = hexToRgba2(internal2.resolveSemanticColor(theme, nativeDefault.colors.EXPRESSIVE_GRADIENT_PURPLE_END));
        ({ label: obj13.acceptLabelText, actionable: obj13.canBeAccepted, actionable: obj13.embedCanBeTapped } = tmpResultResult);
        return obj8;
      }
    }
  }
  const obj14 = { headerText: str.toUpperCase(), embedCanBeTapped: false, canBeAccepted: false };
  const merged3 = Object.assign(obj3);
  const intl5 = intl7.intl;
  ({ resolvingGradientStart: obj11.resolvingGradientStart, resolvingGradientEnd: obj11.resolvingGradientEnd } = colors);
  str = intl5.string(intl7.t["N/g9Z4"]);
  return obj14;
}
