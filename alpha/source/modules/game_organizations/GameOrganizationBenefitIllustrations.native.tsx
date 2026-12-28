// Module ID: 12810
// Function ID: 12811
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12811, 12815, 12819, 2]

// Module 12810 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12811 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12815 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12819 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
