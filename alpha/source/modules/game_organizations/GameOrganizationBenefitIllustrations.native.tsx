// Module ID: 12379
// Function ID: 12380
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12380, 12384, 12388, 2]

// Module 12379 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12380 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12384 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12388 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
