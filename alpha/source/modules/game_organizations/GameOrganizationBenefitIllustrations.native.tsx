// Module ID: 12800
// Function ID: 12801
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12801, 12805, 12809, 2]

// Module 12800 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12801 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12805 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12809 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
