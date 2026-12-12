// Module ID: 21003
// Function ID: 21004
// Name: isVoiceRecordingAllowedForUser
// Dependencies: [502, 2144, 15561, 2]
// Exports: isVoiceRecordingAllowedForUser

// Module 21003 (isVoiceRecordingAllowedForUser)
import isClipsEnabled from "isClipsEnabled" /* 15561 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ClipsStore from "ClipsStore" /* 2144 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/clips/isVoiceRecordingAllowedForUser.tsx");

export function isVoiceRecordingAllowedForUser(arg0) {
  let isClipsEnabledResult;
  if (arg0 === AuthenticationStore.getId()) {
    const obj = isClipsEnabled;
    isClipsEnabledResult = obj.isClipsEnabled();
  } else {
    isClipsEnabledResult = ClipsStore.isVoiceRecordingAllowedForUser(arg0);
  }
  return isClipsEnabledResult;
}
