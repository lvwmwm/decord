// Module ID: 12638
// Function ID: 12639
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12639, 12643, 12647, 2]

// Module 12638 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12639 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12643 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12647 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
