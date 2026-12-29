// Module ID: 18608
// Function ID: 18609
// Name: useAdPersonalizationTogglesDisabled
// Dependencies: [16145, 504, 2]
// Exports: useAdPersonalizationFirstPartyLocked, useAdPersonalizationThirdPartyLocked

// Module 18608 (useAdPersonalizationTogglesDisabled)
import get_initialized from "get initialized" /* 504 */;
import AdPersonalizationStore from "AdPersonalizationStore" /* 16145 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/ads/hooks/useAdPersonalizationTogglesDisabled.tsx");

export function useAdPersonalizationFirstPartyLocked() {
  let firstPartyLocked;
  const items = [AdPersonalizationStore];
  const obj = get_initialized;
  return obj.useStateFromStores(items, () => firstPartyLocked.isFirstPartyLocked());
}
export function useAdPersonalizationThirdPartyLocked() {
  let thirdPartyLocked;
  const items = [AdPersonalizationStore];
  const obj = get_initialized;
  return obj.useStateFromStores(items, () => thirdPartyLocked.isThirdPartyLocked());
}
