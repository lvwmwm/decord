// Module ID: 12886
// Function ID: 12887
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12887, 12891, 12895, 2]

// Module 12886 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12887 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12891 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12895 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
