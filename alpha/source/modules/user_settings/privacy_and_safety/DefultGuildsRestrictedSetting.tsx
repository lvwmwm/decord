// Module ID: 18256
// Function ID: 18257
// Name: DefultGuildsRestrictedSetting
// Dependencies: [5138, 2]
// Exports: useDefaultGuildsRestricted

// Module 18256 (DefultGuildsRestrictedSetting)
import UserSettings from "UserSettings" /* 5138 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_settings/privacy_and_safety/DefultGuildsRestrictedSetting.tsx");

export function useDefaultGuildsRestricted() {
  const DefaultGuildsRestricted = UserSettings.DefaultGuildsRestricted;
  const setting = DefaultGuildsRestricted.useSetting();
  const DefaultGuildsRestrictedV2 = UserSettings.DefaultGuildsRestrictedV2;
  let setting1 = DefaultGuildsRestrictedV2.useSetting();
  if (null == setting1) {
    setting1 = setting || setting;
  }
  return setting1;
}
