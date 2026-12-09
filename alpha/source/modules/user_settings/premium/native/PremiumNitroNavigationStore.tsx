// Module ID: 10309
// Function ID: 10310
// Name: PremiumNitroNavigationStore
// Dependencies: [5794, 2]

// Module 10309 (PremiumNitroNavigationStore)
import ZustandStore from "ZustandStore" /* 5794 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ scrollToSectionId: "guild" }));
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumNitroNavigationStore.tsx");

export default zustandStore;
export const NitroHomeSectionId = { REFERRAL_PROGRAM: "referralProgram" };
