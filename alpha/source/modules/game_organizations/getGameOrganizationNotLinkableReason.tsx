// Module ID: 21001
// Function ID: 21002
// Name: getGameOrganizationNotLinkableReason
// Dependencies: [2708, 2]
// Exports: default

// Module 21001 (getGameOrganizationNotLinkableReason)
import _modDef2708 from "module_2708" /* 2708 */;
import size from "module_2" /* 2 */;

let canLink, set;

const result = size.fileFinishedImporting("modules/game_organizations/getGameOrganizationNotLinkableReason.tsx");

export default function getGameOrganizationNotLinkableReason(guildId) {
  if (null != guildId.guildId) {
    return _modDef2708.fxZSL6;
  } else if (guildId.userIsBlockedFromLink) {
    return _modDef2708["0kSKEH"];
  } else {
    const _Set = Set;
    const self = this;
    const self2 = this;
    set = new Set(guildId.member.gameOrganizationRoleIds);
    const roles = guildId.roles;
    let kIqT8Y = null;
    if (!roles.some((canLink) => {
      canLink = canLink.canLink && set.has(canLink.id);
      return canLink;
    })) {
      kIqT8Y = _modDef2708.kIqT8Y;
    }
    return kIqT8Y;
  }
};
