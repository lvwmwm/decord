// Module ID: 18682
// Function ID: 18683
// Name: useAdPersonalizationTogglesDisabled
// Dependencies: [16236, 504, 2]
// Exports: useAdPersonalizationFirstPartyLocked, useAdPersonalizationThirdPartyLocked

// Module 18682 (useAdPersonalizationTogglesDisabled)
import get_initialized from "get initialized" /* 504 */;
import AdPersonalizationStore from "AdPersonalizationStore" /* 16236 */;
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
