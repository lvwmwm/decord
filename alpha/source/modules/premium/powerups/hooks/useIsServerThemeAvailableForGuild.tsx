// Module ID: 15281
// Function ID: 15282
// Name: useIsServerThemeAvailableForGuild
// Dependencies: [15282, 2]
// Exports: default

// Module 15281 (useIsServerThemeAvailableForGuild)
import GuildThemeResolver from "GuildThemeResolver" /* 15282 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/powerups/hooks/useIsServerThemeAvailableForGuild.tsx");

export default function useIsServerThemeAvailableForGuild(arg0, GuildThemeNuxTrigger) {
  const obj = GuildThemeResolver;
  return null != obj.useEnabledGuildThemeForGuildId(arg0, GuildThemeNuxTrigger);
};
