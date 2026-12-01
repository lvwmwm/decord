// Module ID: 16733
// Function ID: 16734
// Name: openVideoQuestModal
// Dependencies: [8376, 16726, 1270, 6131, 16734, 2121, 9991, 2]
// Exports: default

// Module 16733 (openVideoQuestModal)
import v1All from "v1" /* 1270 */;
import VideoQuestUtils from "VideoQuestUtils" /* 9991 */;
import QuestStore from "QuestStore" /* 8376 */;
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
      sourceQuestContent(16726)();
    }
  }
  let obj2 = v1All;
  const v4Result = obj2.v4();
  importAll = v4Result;
  const pushLazy = sourceQuestContent(6131).pushLazy;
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
  sourceQuestContent(6131);
  const tmp9 = questId(2121)(16734, dependencyMap.paths);
  const obj4 = questId(9991);
  return pushLazy(tmp9, obj3, obj4.getVideoQuestModalKey(questId));
};
