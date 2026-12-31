// Module ID: 21442
// Function ID: 21443
// Name: isVoiceRecordingAllowedForUser
// Dependencies: [502, 2147, 16156, 2]
// Exports: isVoiceRecordingAllowedForUser

// Module 21442 (isVoiceRecordingAllowedForUser)
import isClipsEnabled from "isClipsEnabled" /* 16156 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ClipsStore from "ClipsStore" /* 2147 */;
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
