// Module ID: 21241
// Function ID: 21242
// Name: isVoiceRecordingAllowedForUser
// Dependencies: [502, 2146, 15875, 2]
// Exports: isVoiceRecordingAllowedForUser

// Module 21241 (isVoiceRecordingAllowedForUser)
import isClipsEnabled from "isClipsEnabled" /* 15875 */;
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
