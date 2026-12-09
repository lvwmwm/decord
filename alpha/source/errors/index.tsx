// Module ID: 5878
// Function ID: 5879
// Name: V6OrEarlierAPIError
// Dependencies: [2, 5024, 5879, 5880, 5881, 5882, 5885, 5886, 5887]

// Module 5878 (V6OrEarlierAPIError)
import errors_V6OrEarlierAPIErrorDefault from "errors/V6OrEarlierAPIError" /* 5024 */;
import APIErrorDefault from "APIError" /* 5879 */;
import BillingErrorDefault from "BillingError" /* 5880 */;
import StripeErrorDefault from "StripeError" /* 5881 */;
import NativeDispatchErrorDefault from "NativeDispatchError" /* 5882 */;
import AppliedGuildBoostErrorDefault from "AppliedGuildBoostError" /* 5885 */;
import ClientOutdatedAcceptGiftErrorDefault from "ClientOutdatedAcceptGiftError" /* 5886 */;
import UploadVoiceDebugLogsError from "UploadVoiceDebugLogsError" /* 5887 */;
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
