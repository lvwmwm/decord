// Module ID: 12169
// Function ID: 12170
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12170, 12174, 12178, 2]

// Module 12169 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12170 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12174 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12178 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
