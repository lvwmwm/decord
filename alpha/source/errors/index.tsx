// Module ID: 6076
// Function ID: 6077
// Name: V6OrEarlierAPIError
// Dependencies: [2, 5220, 6077, 6078, 6079, 6080, 6083, 6084, 6085]

// Module 6076 (V6OrEarlierAPIError)
import errors_V6OrEarlierAPIErrorDefault from "errors/V6OrEarlierAPIError" /* 5220 */;
import APIErrorDefault from "APIError" /* 6077 */;
import BillingErrorDefault from "BillingError" /* 6078 */;
import StripeErrorDefault from "StripeError" /* 6079 */;
import NativeDispatchErrorDefault from "NativeDispatchError" /* 6080 */;
import AppliedGuildBoostErrorDefault from "AppliedGuildBoostError" /* 6083 */;
import ClientOutdatedAcceptGiftErrorDefault from "ClientOutdatedAcceptGiftError" /* 6084 */;
import UploadVoiceDebugLogsError from "UploadVoiceDebugLogsError" /* 6085 */;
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
