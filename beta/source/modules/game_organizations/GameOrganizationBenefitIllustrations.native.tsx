// Module ID: 12418
// Function ID: 12419
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12419, 12423, 12427, 2]

// Module 12418 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12419 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12423 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12427 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
