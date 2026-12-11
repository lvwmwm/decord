// Module ID: 5915
// Function ID: 5916
// Name: V6OrEarlierAPIError
// Dependencies: [2, 5062, 5916, 5917, 5918, 5919, 5922, 5923, 5924]

// Module 5915 (V6OrEarlierAPIError)
import errors_V6OrEarlierAPIErrorDefault from "errors/V6OrEarlierAPIError" /* 5062 */;
import APIErrorDefault from "APIError" /* 5916 */;
import BillingErrorDefault from "BillingError" /* 5917 */;
import StripeErrorDefault from "StripeError" /* 5918 */;
import NativeDispatchErrorDefault from "NativeDispatchError" /* 5919 */;
import AppliedGuildBoostErrorDefault from "AppliedGuildBoostError" /* 5922 */;
import ClientOutdatedAcceptGiftErrorDefault from "ClientOutdatedAcceptGiftError" /* 5923 */;
import UploadVoiceDebugLogsError from "UploadVoiceDebugLogsError" /* 5924 */;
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
