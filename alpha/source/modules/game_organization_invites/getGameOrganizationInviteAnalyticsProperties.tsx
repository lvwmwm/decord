// Module ID: 12237
// Function ID: 12238
// Name: getGameOrganizationInviteAnalyticsProperties
// Dependencies: [2]
// Exports: default

// Module 12237 (getGameOrganizationInviteAnalyticsProperties)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/game_organization_invites/getGameOrganizationInviteAnalyticsProperties.tsx");

export default function getGameOrganizationInviteAnalyticsProperties(code) {
  return { invite_code: code.code, application_id: code.application.id, game_organization_id: code.organization.id, linked_guild_id: code.guildId };
};
