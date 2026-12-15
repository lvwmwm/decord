// Module ID: 12381
// Function ID: 12382
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12382, 12386, 12390, 2]

// Module 12381 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12382 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12386 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12390 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
