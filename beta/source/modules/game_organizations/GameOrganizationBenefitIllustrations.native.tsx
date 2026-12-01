// Module ID: 12361
// Function ID: 12362
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12362, 12366, 12370, 2]

// Module 12361 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12362 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12366 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12370 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
