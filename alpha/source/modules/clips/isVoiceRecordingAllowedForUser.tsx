// Module ID: 21179
// Function ID: 21180
// Name: isVoiceRecordingAllowedForUser
// Dependencies: [502, 2145, 15653, 2]
// Exports: isVoiceRecordingAllowedForUser

// Module 21179 (isVoiceRecordingAllowedForUser)
import isClipsEnabled from "isClipsEnabled" /* 15653 */;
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
