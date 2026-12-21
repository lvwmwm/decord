// Module ID: 12683
// Function ID: 12684
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12684, 12688, 12692, 2]

// Module 12683 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12684 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12688 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12692 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
