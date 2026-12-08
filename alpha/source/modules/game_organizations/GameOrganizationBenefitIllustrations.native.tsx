// Module ID: 12268
// Function ID: 12269
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12269, 12273, 12277, 2]

// Module 12268 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12269 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12273 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12277 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
