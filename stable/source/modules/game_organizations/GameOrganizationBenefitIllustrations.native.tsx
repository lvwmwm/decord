// Module ID: 12260
// Function ID: 12261
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12261, 12265, 12269, 2]

// Module 12260 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12261 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12265 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12269 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
