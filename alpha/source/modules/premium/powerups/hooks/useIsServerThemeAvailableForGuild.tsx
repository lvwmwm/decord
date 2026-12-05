// Module ID: 15224
// Function ID: 15225
// Name: useIsServerThemeAvailableForGuild
// Dependencies: [15225, 2]
// Exports: default

// Module 15224 (useIsServerThemeAvailableForGuild)
import GuildThemeResolver from "GuildThemeResolver" /* 15225 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/powerups/hooks/useIsServerThemeAvailableForGuild.tsx");

export default function useIsServerThemeAvailableForGuild(arg0, GuildThemeNuxTrigger) {
  const obj = GuildThemeResolver;
  return null != obj.useEnabledGuildThemeForGuildId(arg0, GuildThemeNuxTrigger);
};
