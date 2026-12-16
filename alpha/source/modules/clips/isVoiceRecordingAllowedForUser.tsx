// Module ID: 21184
// Function ID: 21185
// Name: isVoiceRecordingAllowedForUser
// Dependencies: [502, 2145, 15655, 2]
// Exports: isVoiceRecordingAllowedForUser

// Module 21184 (isVoiceRecordingAllowedForUser)
import isClipsEnabled from "isClipsEnabled" /* 15655 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ClipsStore from "ClipsStore" /* 2145 */;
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
