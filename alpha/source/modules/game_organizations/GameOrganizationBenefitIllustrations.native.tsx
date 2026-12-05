// Module ID: 12222
// Function ID: 12223
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12223, 12227, 12231, 2]

// Module 12222 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12223 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12227 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12231 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
