// Module ID: 19657
// Function ID: 19658
// Name: shouldExcludeSafeAreaForModalKey
// Dependencies: [1071, 12532, 12291, 8941, 9053, 2]
// Exports: shouldExcludeSafeAreaForModalKey

// Module 19657 (shouldExcludeSafeAreaForModalKey)
import Constants2 from "Constants" /* 1071 */;
import SharePreparingModalConstants from "SharePreparingModalConstants" /* 8941 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9053 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12532 */;
import Constants from "Constants" /* 12291 */;
import size from "module_2" /* 2 */;

let OAUTH2_AUTHORIZE_MODAL_KEY;
let OAUTH2_ERROR_RESULT_MODAL_KEY;
let OAUTH2_SUCCESS_RESULT_MODAL_KEY;
const MEDIA_MODAL_KEY = Constants2.MEDIA_MODAL_KEY;
const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
({ OAUTH2_AUTHORIZE_MODAL_KEY, OAUTH2_ERROR_RESULT_MODAL_KEY, OAUTH2_SUCCESS_RESULT_MODAL_KEY } = Constants);
const items = [CHECKPOINT_MODAL_KEY, MEDIA_MODAL_KEY, OAUTH2_AUTHORIZE_MODAL_KEY, OAUTH2_SUCCESS_RESULT_MODAL_KEY, OAUTH2_ERROR_RESULT_MODAL_KEY, SharePreparingModalConstants.SHARE_PREPARING_MODAL_KEY];
const set = new Set(items);
const result = size.fileFinishedImporting("modules/safe_area/shouldExcludeSafeAreaForModalKey.native.tsx");

export function shouldExcludeSafeAreaForModalKey(key) {
  let tmp = null != key;
  if (tmp) {
    const obj = PrivateChannelCallUtils;
    const hasItem = obj.isVoiceChannelModalKey(key) || set.has(key);
    tmp = hasItem;
  }
  return tmp;
}
