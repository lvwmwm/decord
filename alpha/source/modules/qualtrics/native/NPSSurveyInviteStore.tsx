// Module ID: 18677
// Function ID: 18678
// Name: NPSSurveyInviteStore
// Dependencies: [560, 2]
// Exports: setNPSSurveyInviteVisible, useIsNPSSurveyInviteVisible

// Module 18677 (NPSSurveyInviteStore)
import module_560 from "module_560" /* 560 */;
import size from "module_2" /* 2 */;

const state = module_560.create(() => ({ isInviteVisible: false }));
const result = size.fileFinishedImporting("modules/qualtrics/native/NPSSurveyInviteStore.tsx");

export function setNPSSurveyInviteVisible(isInviteVisible) {
  const obj = { isInviteVisible };
  state.setState(obj);
}
export function useIsNPSSurveyInviteVisible() {
  return state((isInviteVisible) => isInviteVisible.isInviteVisible);
}
