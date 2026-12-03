// Module ID: 15045
// Function ID: 15046
// Name: ActivateDeviceUtils
// Dependencies: [1071, 7838, 2]
// Exports: clientIdToActivateDevicePlatform

// Module 15045 (ActivateDeviceUtils)
import Constants from "Constants" /* 1071 */;
import ConsoleOAuthApplications from "ConsoleOAuthApplications" /* 7838 */;
import size from "module_2" /* 2 */;

const PlatformTypes = Constants.PlatformTypes;
const result = size.fileFinishedImporting("modules/activate_device/ActivateDeviceUtils.tsx");

export function clientIdToActivateDevicePlatform(clientId) {
  let PLAYSTATION;
  if (clientId === ConsoleOAuthApplications.ConsoleOAuthApplications.PLAYSTATION_APPLICATION_ID) {
    PLAYSTATION = PlatformTypes.PLAYSTATION;
  } else {
    PLAYSTATION = null;
    if (clientId === ConsoleOAuthApplications.ConsoleOAuthApplications.PLAYSTATION_STAGING_APPLICATION_ID) {
      PLAYSTATION = PlatformTypes.PLAYSTATION_STAGING;
    }
  }
  return PLAYSTATION;
}
