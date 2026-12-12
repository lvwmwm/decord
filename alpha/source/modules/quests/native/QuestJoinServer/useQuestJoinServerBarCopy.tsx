// Module ID: 17309
// Function ID: 17310
// Name: useQuestJoinServerBarCopy
// Dependencies: [14606, 9749, 1113, 2]
// Exports: useQuestJoinServerBarCopy

// Module 17309 (useQuestJoinServerBarCopy)
import QuestTaskUtils from "QuestTaskUtils" /* 9749 */;
import QuestCopyHooks from "QuestCopyHooks" /* 14606 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/QuestJoinServer/useQuestJoinServerBarCopy.tsx");

export function useQuestJoinServerBarCopy(quest) {
  let num;
  const obj = QuestCopyHooks;
  const questBarTitle = obj.useQuestBarTitle(quest);
  const obj2 = QuestTaskUtils;
  if (obj2.hasAchievementInPlatformTask(quest)) {
    const userStatus = quest.userStatus;
    let claimedAt;
    if (userStatus != null) {
      claimedAt = userStatus.claimedAt;
    }
    const userStatus2 = quest.userStatus;
    let completedAt;
    if (userStatus2 != null) {
      completedAt = userStatus2.completedAt;
    }
    let stringResult = questBarTitle;
    if (null != completedAt) {
      const intl = tmp(1113).intl;
      stringResult = intl.string(tmp(1113).t["ij5E/5"]);
    }
    const intl2 = tmp(1113).intl;
    if (null == completedAt) {
      let IlqtL9;
      if (null == claimedAt) {
        IlqtL9 = tmp(1113).t.CLq3uY;
      }
      const tmp9Result = tmp9(IlqtL9);
      if (null != claimedAt) {
        const intl3 = tmp(1113).intl;
        stringResult = intl3.string(tmp(1113).t.B2FrZ9);
      }
      const obj3 = { title: stringResult, subtitle: tmp9Result, progress: num };
      if (null != completedAt) {
        num = 1;
      } else {
        num = 0;
      }
      return obj3;
    }
    IlqtL9 = tmp(1113).t.IlqtL9;
  } else {
    return null;
  }
}
