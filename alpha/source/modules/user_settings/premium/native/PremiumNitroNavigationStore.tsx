// Module ID: 10166
// Function ID: 10167
// Name: PremiumNitroNavigationStore
// Dependencies: [5741, 2]

// Module 10166 (PremiumNitroNavigationStore)
import ZustandStore from "ZustandStore" /* 5741 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ scrollToSectionId: "raw" }));
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumNitroNavigationStore.tsx");

export default zustandStore;
export const NitroHomeSectionId = { REFERRAL_PROGRAM: "referralProgram" };
