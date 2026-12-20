// Module ID: 10441
// Function ID: 10442
// Name: PremiumNitroNavigationStore
// Dependencies: [5897, 2]

// Module 10441 (PremiumNitroNavigationStore)
import ZustandStore from "ZustandStore" /* 5897 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ scrollToSectionId: "fileFinishedImporting" }));
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumNitroNavigationStore.tsx");

export default zustandStore;
export const NitroHomeSectionId = { REFERRAL_PROGRAM: "referralProgram" };
