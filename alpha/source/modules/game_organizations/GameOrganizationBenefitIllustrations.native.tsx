// Module ID: 12258
// Function ID: 12259
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12259, 12263, 12267, 2]

// Module 12258 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12259 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12263 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12267 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
