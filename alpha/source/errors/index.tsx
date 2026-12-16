// Module ID: 5984
// Function ID: 5985
// Name: V6OrEarlierAPIError
// Dependencies: [2, 5134, 5985, 5986, 5987, 5988, 5991, 5992, 5993]

// Module 5984 (V6OrEarlierAPIError)
import errors_V6OrEarlierAPIErrorDefault from "errors/V6OrEarlierAPIError" /* 5134 */;
import APIErrorDefault from "APIError" /* 5985 */;
import BillingErrorDefault from "BillingError" /* 5986 */;
import StripeErrorDefault from "StripeError" /* 5987 */;
import NativeDispatchErrorDefault from "NativeDispatchError" /* 5988 */;
import AppliedGuildBoostErrorDefault from "AppliedGuildBoostError" /* 5991 */;
import ClientOutdatedAcceptGiftErrorDefault from "ClientOutdatedAcceptGiftError" /* 5992 */;
import UploadVoiceDebugLogsError from "UploadVoiceDebugLogsError" /* 5993 */;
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
