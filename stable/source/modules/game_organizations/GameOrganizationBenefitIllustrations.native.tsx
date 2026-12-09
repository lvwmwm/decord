// Module ID: 12419
// Function ID: 12420
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12420, 12424, 12428, 2]

// Module 12419 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12420 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12424 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12428 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
