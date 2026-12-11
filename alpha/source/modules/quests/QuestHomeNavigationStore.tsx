// Module ID: 9727
// Function ID: 9728
// Name: QuestHomeNavigationStore
// Dependencies: [5831, 2]

// Module 9727 (QuestHomeNavigationStore)
import ZustandStore from "ZustandStore" /* 5831 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ sort: null, filter: null, scrollToQuestId: null, scrollToSection: null }));
const result = size.fileFinishedImporting("modules/quests/QuestHomeNavigationStore.tsx");

export default zustandStore;
export const QuestHomeSection = { ORBS_ARCADE: "orbs_arcade", QUESTS: "quests" };
