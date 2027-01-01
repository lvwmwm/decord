// Module ID: 13027
// Function ID: 13028
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [13028, 13032, 13036, 2]

// Module 13027 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 13028 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 13032 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 13036 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
