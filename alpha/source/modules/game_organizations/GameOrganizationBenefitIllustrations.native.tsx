// Module ID: 12102
// Function ID: 12103
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12103, 12107, 12111, 2]

// Module 12102 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12103 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12107 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12111 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
