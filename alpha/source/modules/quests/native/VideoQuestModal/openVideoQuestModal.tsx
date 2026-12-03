// Module ID: 16955
// Function ID: 16956
// Name: openVideoQuestModal
// Dependencies: [9590, 16948, 1270, 5719, 16956, 2123, 9795, 2]
// Exports: default

// Module 16955 (openVideoQuestModal)
import v1All from "v1" /* 1270 */;
import VideoQuestUtils from "VideoQuestUtils" /* 9795 */;
import QuestStore from "QuestStore" /* 9590 */;
import size from "module_2" /* 2 */;

let importAll;

const result = size.fileFinishedImporting("modules/quests/native/VideoQuestModal/openVideoQuestModal.tsx");

export default function openVideoQuestModal(questId) {
  let initialStep;
  let questContentPosition;
  questId = questId.questId;
  const sourceQuestContent = questId.sourceQuestContent;
  let obj = QuestStore;
  ({ questContentPosition, initialStep } = questId);
  if (QuestStore.isQuestAccessSuspended) {
    const quest = obj.getQuest(questId);
    let completedAt;
    if (quest != null) {
      const userStatus = quest.userStatus;
      if (userStatus != null) {
        completedAt = userStatus.completedAt;
      }
    }
    if (null == completedAt) {
      sourceQuestContent(16948)();
    }
  }
  let obj2 = v1All;
  const v4Result = obj2.v4();
  importAll = v4Result;
  const pushLazy = sourceQuestContent(5719).pushLazy;
  const obj3 = {
    questId,
    questContentPosition,
    videoSessionId: v4Result,
    initialStep,
    onClose() {
      const obj = VideoQuestUtils;
      const obj2 = { questId, sourceQuestContent, videoSessionId: importAll };
      return obj.handleVideoQuestModalClose(obj2);
    },
    sourceQuestContent
  };
  sourceQuestContent(5719);
  const tmp9 = questId(2123)(16956, dependencyMap.paths);
  const obj4 = questId(9795);
  return pushLazy(tmp9, obj3, obj4.getVideoQuestModalKey(questId));
};
