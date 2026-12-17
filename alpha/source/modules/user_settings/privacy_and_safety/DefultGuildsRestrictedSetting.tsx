// Module ID: 18295
// Function ID: 18296
// Name: DefultGuildsRestrictedSetting
// Dependencies: [5143, 2]
// Exports: useDefaultGuildsRestricted

// Module 18295 (DefultGuildsRestrictedSetting)
import UserSettings from "UserSettings" /* 5143 */;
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
