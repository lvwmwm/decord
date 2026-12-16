// Module ID: 10440
// Function ID: 10441
// Name: PremiumNitroNavigationStore
// Dependencies: [5900, 2]

// Module 10440 (PremiumNitroNavigationStore)
import ZustandStore from "ZustandStore" /* 5900 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ scrollToSectionId: "fileBytes" }));
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumNitroNavigationStore.tsx");

export default zustandStore;
export const NitroHomeSectionId = { REFERRAL_PROGRAM: "referralProgram" };
