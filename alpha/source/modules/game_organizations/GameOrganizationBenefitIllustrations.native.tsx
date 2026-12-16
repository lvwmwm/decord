// Module ID: 12512
// Function ID: 12513
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12513, 12517, 12521, 2]

// Module 12512 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12513 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12517 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12521 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
