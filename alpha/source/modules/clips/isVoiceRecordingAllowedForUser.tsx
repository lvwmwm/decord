// Module ID: 21380
// Function ID: 21381
// Name: isVoiceRecordingAllowedForUser
// Dependencies: [502, 2147, 16006, 2]
// Exports: isVoiceRecordingAllowedForUser

// Module 21380 (isVoiceRecordingAllowedForUser)
import isClipsEnabled from "isClipsEnabled" /* 16006 */;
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
