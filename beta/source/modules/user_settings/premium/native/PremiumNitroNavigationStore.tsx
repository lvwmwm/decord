// Module ID: 10288
// Function ID: 10289
// Name: PremiumNitroNavigationStore
// Dependencies: [5779, 2]

// Module 10288 (PremiumNitroNavigationStore)
import ZustandStore from "ZustandStore" /* 5779 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ scrollToSectionId: "includes" }));
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumNitroNavigationStore.tsx");

export default zustandStore;
export const NitroHomeSectionId = { REFERRAL_PROGRAM: "referralProgram" };
