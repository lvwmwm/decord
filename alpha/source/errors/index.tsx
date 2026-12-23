// Module ID: 6078
// Function ID: 6079
// Name: V6OrEarlierAPIError
// Dependencies: [2, 5222, 6079, 6080, 6081, 6082, 6085, 6086, 6087]

// Module 6078 (V6OrEarlierAPIError)
import errors_V6OrEarlierAPIErrorDefault from "errors/V6OrEarlierAPIError" /* 5222 */;
import APIErrorDefault from "APIError" /* 6079 */;
import BillingErrorDefault from "BillingError" /* 6080 */;
import StripeErrorDefault from "StripeError" /* 6081 */;
import NativeDispatchErrorDefault from "NativeDispatchError" /* 6082 */;
import AppliedGuildBoostErrorDefault from "AppliedGuildBoostError" /* 6085 */;
import ClientOutdatedAcceptGiftErrorDefault from "ClientOutdatedAcceptGiftError" /* 6086 */;
import UploadVoiceDebugLogsError from "UploadVoiceDebugLogsError" /* 6087 */;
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
