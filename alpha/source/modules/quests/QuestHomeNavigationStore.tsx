// Module ID: 9656
// Function ID: 9657
// Name: QuestHomeNavigationStore
// Dependencies: [5776, 2]

// Module 9656 (QuestHomeNavigationStore)
import ZustandStore from "ZustandStore" /* 5776 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ sort: null, filter: null, scrollToQuestId: null, scrollToSection: null }));
const result = size.fileFinishedImporting("modules/quests/QuestHomeNavigationStore.tsx");

export default zustandStore;
export const QuestHomeSection = { ORBS_ARCADE: "orbs_arcade", QUESTS: "quests" };
