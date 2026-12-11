// Module ID: 9716
// Function ID: 9717
// Name: QuestHomeNavigationStore
// Dependencies: [5828, 2]

// Module 9716 (QuestHomeNavigationStore)
import ZustandStore from "ZustandStore" /* 5828 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ sort: null, filter: null, scrollToQuestId: null, scrollToSection: null }));
const result = size.fileFinishedImporting("modules/quests/QuestHomeNavigationStore.tsx");

export default zustandStore;
export const QuestHomeSection = { ORBS_ARCADE: "orbs_arcade", QUESTS: "quests" };
