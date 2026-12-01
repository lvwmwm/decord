// Module ID: 9892
// Function ID: 9893
// Name: QuestHomeNavigationStore
// Dependencies: [5233, 2]

// Module 9892 (QuestHomeNavigationStore)
import ZustandStore from "ZustandStore" /* 5233 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ sort: null, filter: null, scrollToQuestId: null, scrollToSection: null }));
const result = size.fileFinishedImporting("modules/quests/QuestHomeNavigationStore.tsx");

export default zustandStore;
export const QuestHomeSection = { ORBS_ARCADE: "orbs_arcade", QUESTS: "quests" };
