// Module ID: 17717
// Function ID: 17718
// Name: openVideoQuestModal
// Dependencies: [9898, 17708, 1273, 5973, 17718, 2128, 10102, 2]
// Exports: default

// Module 17717 (openVideoQuestModal)
import v1All from "v1" /* 1273 */;
import VideoQuestUtils from "VideoQuestUtils" /* 10102 */;
import QuestStore from "QuestStore" /* 9898 */;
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
      sourceQuestContent(17708)();
    }
  }
  let obj2 = v1All;
  const v4Result = obj2.v4();
  importAll = v4Result;
  const pushLazy = sourceQuestContent(5973).pushLazy;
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
  sourceQuestContent(5973);
  const tmp9 = questId(2128)(17718, dependencyMap.paths);
  const obj4 = questId(10102);
  return pushLazy(tmp9, obj3, obj4.getVideoQuestModalKey(questId));
};
