// Module ID: 12382
// Function ID: 12383
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12383, 12387, 12391, 2]

// Module 12382 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12383 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12387 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12391 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
