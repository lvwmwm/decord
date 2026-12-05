// Module ID: 12170
// Function ID: 12171
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12171, 12175, 12179, 2]

// Module 12170 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12171 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12175 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12179 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
