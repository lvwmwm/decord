// Module ID: 12304
// Function ID: 12305
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12305, 12309, 12313, 2]

// Module 12304 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12305 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12309 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12313 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
