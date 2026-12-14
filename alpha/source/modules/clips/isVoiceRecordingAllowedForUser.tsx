// Module ID: 21024
// Function ID: 21025
// Name: isVoiceRecordingAllowedForUser
// Dependencies: [502, 2144, 15564, 2]
// Exports: isVoiceRecordingAllowedForUser

// Module 21024 (isVoiceRecordingAllowedForUser)
import isClipsEnabled from "isClipsEnabled" /* 15564 */;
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
