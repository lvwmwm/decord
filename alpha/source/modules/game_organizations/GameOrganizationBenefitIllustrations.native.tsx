// Module ID: 12553
// Function ID: 12554
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12554, 12558, 12562, 2]

// Module 12553 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12554 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12558 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12562 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
