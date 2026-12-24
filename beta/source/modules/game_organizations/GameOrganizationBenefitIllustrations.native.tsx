// Module ID: 12798
// Function ID: 12799
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12799, 12803, 12807, 2]

// Module 12798 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12799 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12803 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12807 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
