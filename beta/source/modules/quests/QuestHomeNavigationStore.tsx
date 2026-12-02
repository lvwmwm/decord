// Module ID: 9949
// Function ID: 9950
// Name: QuestHomeNavigationStore
// Dependencies: [5290, 2]

// Module 9949 (QuestHomeNavigationStore)
import ZustandStore from "ZustandStore" /* 5290 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ sort: null, filter: null, scrollToQuestId: null, scrollToSection: null }));
const result = size.fileFinishedImporting("modules/quests/QuestHomeNavigationStore.tsx");

export default zustandStore;
export const QuestHomeSection = { ORBS_ARCADE: "orbs_arcade", QUESTS: "quests" };
