// Module ID: 12364
// Function ID: 12365
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12365, 12369, 12373, 2]

// Module 12364 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12365 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12369 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12373 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
