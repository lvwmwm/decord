// Module ID: 12640
// Function ID: 12641
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12641, 12645, 12649, 2]

// Module 12640 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12641 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12645 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12649 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
