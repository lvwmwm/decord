// Module ID: 21233
// Function ID: 21234
// Name: isVoiceRecordingAllowedForUser
// Dependencies: [502, 2146, 15867, 2]
// Exports: isVoiceRecordingAllowedForUser

// Module 21233 (isVoiceRecordingAllowedForUser)
import isClipsEnabled from "isClipsEnabled" /* 15867 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ClipsStore from "ClipsStore" /* 2146 */;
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
