// Module ID: 18893
// Function ID: 18894
// Name: SurveyInviteStore
// Dependencies: [560, 2]
// Exports: setSurveyInviteVisible, useIsSurveyInviteVisible

// Module 18893 (SurveyInviteStore)
import module_560 from "module_560" /* 560 */;
import size from "module_2" /* 2 */;

const state = module_560.create(() => ({ isInviteVisible: false }));
const result = size.fileFinishedImporting("modules/qualtrics/native/SurveyInviteStore.tsx");

export function setSurveyInviteVisible(isInviteVisible) {
  const obj = { isInviteVisible };
  state.setState(obj);
}
export function useIsSurveyInviteVisible() {
  return state((isInviteVisible) => isInviteVisible.isInviteVisible);
}
