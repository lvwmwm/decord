// Module ID: 9681
// Function ID: 9682
// Name: QuestHomeNavigationStore
// Dependencies: [5794, 2]

// Module 9681 (QuestHomeNavigationStore)
import ZustandStore from "ZustandStore" /* 5794 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ sort: null, filter: null, scrollToQuestId: null, scrollToSection: null }));
const result = size.fileFinishedImporting("modules/quests/QuestHomeNavigationStore.tsx");

export default zustandStore;
export const QuestHomeSection = { ORBS_ARCADE: "orbs_arcade", QUESTS: "quests" };
