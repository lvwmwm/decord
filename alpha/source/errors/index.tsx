// Module ID: 5860
// Function ID: 5861
// Name: V6OrEarlierAPIError
// Dependencies: [2, 5007, 5861, 5862, 5863, 5864, 5867, 5868, 5869]

// Module 5860 (V6OrEarlierAPIError)
import errors_V6OrEarlierAPIErrorDefault from "errors/V6OrEarlierAPIError" /* 5007 */;
import APIErrorDefault from "APIError" /* 5861 */;
import BillingErrorDefault from "BillingError" /* 5862 */;
import StripeErrorDefault from "StripeError" /* 5863 */;
import NativeDispatchErrorDefault from "NativeDispatchError" /* 5864 */;
import AppliedGuildBoostErrorDefault from "AppliedGuildBoostError" /* 5867 */;
import ClientOutdatedAcceptGiftErrorDefault from "ClientOutdatedAcceptGiftError" /* 5868 */;
import UploadVoiceDebugLogsError from "UploadVoiceDebugLogsError" /* 5869 */;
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
