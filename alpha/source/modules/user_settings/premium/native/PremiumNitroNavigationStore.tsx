// Module ID: 10561
// Function ID: 10562
// Name: PremiumNitroNavigationStore
// Dependencies: [5996, 2]

// Module 10561 (PremiumNitroNavigationStore)
import ZustandStore from "ZustandStore" /* 5996 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ scrollToSectionId: "diversity" }));
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumNitroNavigationStore.tsx");

export default zustandStore;
export const NitroHomeSectionId = { REFERRAL_PROGRAM: "referralProgram" };
