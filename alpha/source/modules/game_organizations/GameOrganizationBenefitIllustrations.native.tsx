// Module ID: 12523
// Function ID: 12524
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12524, 12528, 12532, 2]

// Module 12523 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12524 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12528 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12532 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
