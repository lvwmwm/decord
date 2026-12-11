// Module ID: 5912
// Function ID: 5913
// Name: V6OrEarlierAPIError
// Dependencies: [2, 5058, 5913, 5914, 5915, 5916, 5919, 5920, 5921]

// Module 5912 (V6OrEarlierAPIError)
import errors_V6OrEarlierAPIErrorDefault from "errors/V6OrEarlierAPIError" /* 5058 */;
import APIErrorDefault from "APIError" /* 5913 */;
import BillingErrorDefault from "BillingError" /* 5914 */;
import StripeErrorDefault from "StripeError" /* 5915 */;
import NativeDispatchErrorDefault from "NativeDispatchError" /* 5916 */;
import AppliedGuildBoostErrorDefault from "AppliedGuildBoostError" /* 5919 */;
import ClientOutdatedAcceptGiftErrorDefault from "ClientOutdatedAcceptGiftError" /* 5920 */;
import UploadVoiceDebugLogsError from "UploadVoiceDebugLogsError" /* 5921 */;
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
