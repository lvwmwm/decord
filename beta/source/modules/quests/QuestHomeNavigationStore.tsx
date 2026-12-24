// Module ID: 9924
// Function ID: 9925
// Name: QuestHomeNavigationStore
// Dependencies: [5993, 2]

// Module 9924 (QuestHomeNavigationStore)
import ZustandStore from "ZustandStore" /* 5993 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ sort: null, filter: null, scrollToQuestId: null, scrollToSection: null }));
const result = size.fileFinishedImporting("modules/quests/QuestHomeNavigationStore.tsx");

export default zustandStore;
export const QuestHomeSection = { ORBS_ARCADE: "orbs_arcade", QUESTS: "quests" };
