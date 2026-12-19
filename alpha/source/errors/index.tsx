// Module ID: 5980
// Function ID: 5981
// Name: V6OrEarlierAPIError
// Dependencies: [2, 5123, 5981, 5982, 5983, 5984, 5987, 5988, 5989]

// Module 5980 (V6OrEarlierAPIError)
import errors_V6OrEarlierAPIErrorDefault from "errors/V6OrEarlierAPIError" /* 5123 */;
import APIErrorDefault from "APIError" /* 5981 */;
import BillingErrorDefault from "BillingError" /* 5982 */;
import StripeErrorDefault from "StripeError" /* 5983 */;
import NativeDispatchErrorDefault from "NativeDispatchError" /* 5984 */;
import AppliedGuildBoostErrorDefault from "AppliedGuildBoostError" /* 5987 */;
import ClientOutdatedAcceptGiftErrorDefault from "ClientOutdatedAcceptGiftError" /* 5988 */;
import UploadVoiceDebugLogsError from "UploadVoiceDebugLogsError" /* 5989 */;
import size from "module_2" /* 2 */;

const UploadVoiceDebugLogsErrorDefault = UploadVoiceDebugLogsError;

const result = size.fileFinishedImporting("errors/index.tsx");
const UploadVoiceDebugLogsError_export = UploadVoiceDebugLogsErrorDefault;

export const V6OrEarlierAPIError = errors_V6OrEarlierAPIErrorDefault;
export const APIError = APIErrorDefault;
export const BillingError = BillingErrorDefault;
export const StripeError = StripeErrorDefault;
export const NativeDispatchError = NativeDispatchErrorDefault;
export const AppliedGuildBoostError = AppliedGuildBoostErrorDefault;
export const ClientOutdatedAcceptGiftError = ClientOutdatedAcceptGiftErrorDefault;
export { UploadVoiceDebugLogsError_export as UploadVoiceDebugLogsError };
export const UploadErrorCodes = UploadVoiceDebugLogsError.UploadErrorCodes;
