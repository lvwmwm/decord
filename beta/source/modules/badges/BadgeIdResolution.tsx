// Module ID: 8833
// Function ID: 8834
// Name: BadgeIdResolution
// Dependencies: [8834, 8716, 8835, 8717, 8836, 2]
// Exports: isLegacyBadgeId, legacyBadgeIdToBadgeId, resolveProfileBadgeId, toProfileBadgeLegacyId

// Module 8833 (BadgeIdResolution)
import Constants from "Constants" /* 8716 */;
import BadgeId from "BadgeId" /* 8717 */;
import Constants2 from "Constants" /* 8834 */;
import LegacyBadgeIdMap from "LegacyBadgeIdMap" /* 8835 */;
import types from "types" /* 8836 */;
import size from "module_2" /* 2 */;

const DEFAULT_PREMIUM_BADGE_ID = Constants2.DEFAULT_PREMIUM_BADGE_ID;
const getBadgeName = Constants.getBadgeName;
const items = [BadgeId.BadgeId.PREMIUM_TENURE, DEFAULT_PREMIUM_BADGE_ID];
const items1 = [items, ];
const items2 = [BadgeId.BadgeId.ORB_PROFILE, types.OrbBadges.ORB_PROFILE_BADGE];
items1[1] = items2;
const map = new Map(items1);
const set = new Set(Object.values(LegacyBadgeIdMap.LEGACY_BADGE_ID_MAP));
const result = size.fileFinishedImporting("modules/badges/BadgeIdResolution.tsx");

export function legacyBadgeIdToBadgeId(arg0) {
  return LegacyBadgeIdMap.LEGACY_BADGE_ID_MAP[arg0];
}
export function resolveProfileBadgeId(id) {
  const tmp3 = LegacyBadgeIdMap.LEGACY_BADGE_ID_MAP[id];
  if (null != tmp3) {
    return tmp3;
  } else {
    const tmp4 = BadgeId.BadgeId[id.toUpperCase(id)];
    let tmp5;
    if (typeof tmp4 === "number") {
      tmp5 = tmp4;
    }
    return tmp5;
  }
}
export function toProfileBadgeLegacyId(badge_id) {
  let value = map.get(badge_id);
  if (value == null) {
    value = getBadgeName(badge_id);
  }
  return value;
}
export function isLegacyBadgeId(badge_id) {
  return set.has(badge_id);
}
