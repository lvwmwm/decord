// Module ID: 12510
// Function ID: 12511
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12511, 12515, 12519, 2]

// Module 12510 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12511 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12515 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12519 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
