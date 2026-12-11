// Module ID: 10354
// Function ID: 10355
// Name: PremiumNitroNavigationStore
// Dependencies: [5831, 2]

// Module 10354 (PremiumNitroNavigationStore)
import ZustandStore from "ZustandStore" /* 5831 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ scrollToSectionId: "fileFinishedImporting" }));
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumNitroNavigationStore.tsx");

export default zustandStore;
export const NitroHomeSectionId = { REFERRAL_PROGRAM: "referralProgram" };
