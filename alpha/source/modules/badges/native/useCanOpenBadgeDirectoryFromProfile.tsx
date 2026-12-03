// Module ID: 14547
// Function ID: 14548
// Name: useCanOpenBadgeDirectoryFromProfile
// Dependencies: [13727, 2]
// Exports: useCanOpenBadgeDirectoryFromProfile

// Module 14547 (useCanOpenBadgeDirectoryFromProfile)
import BadgeManagementExperiment from "BadgeManagementExperiment" /* 13727 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/useCanOpenBadgeDirectoryFromProfile.tsx");

export function useCanOpenBadgeDirectoryFromProfile(location) {
  const _location = location.location;
  const obj = BadgeManagementExperiment;
  return obj.useIsBadgeManagementEnabled({ location: _location });
}
