// Module ID: 5889
// Function ID: 5890
// Name: V6OrEarlierAPIError
// Dependencies: [2, 5039, 5890, 5891, 5892, 5893, 5896, 5897, 5898]

// Module 5889 (V6OrEarlierAPIError)
import errors_V6OrEarlierAPIErrorDefault from "errors/V6OrEarlierAPIError" /* 5039 */;
import APIErrorDefault from "APIError" /* 5890 */;
import BillingErrorDefault from "BillingError" /* 5891 */;
import StripeErrorDefault from "StripeError" /* 5892 */;
import NativeDispatchErrorDefault from "NativeDispatchError" /* 5893 */;
import AppliedGuildBoostErrorDefault from "AppliedGuildBoostError" /* 5896 */;
import ClientOutdatedAcceptGiftErrorDefault from "ClientOutdatedAcceptGiftError" /* 5897 */;
import UploadVoiceDebugLogsError from "UploadVoiceDebugLogsError" /* 5898 */;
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
