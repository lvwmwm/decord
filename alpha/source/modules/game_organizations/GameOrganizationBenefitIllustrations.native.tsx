// Module ID: 12347
// Function ID: 12348
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12348, 12352, 12356, 2]

// Module 12347 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12348 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12352 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12356 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
