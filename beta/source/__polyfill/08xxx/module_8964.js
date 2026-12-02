// Module ID: 8964
// Function ID: 8965
// Dependencies: [8954, 5142, 8950, 8965]

// Module 8964
import normalizeColor from "normalizeColor" /* 8950 */;
import _mod8954 from "module_8954" /* 8954 */;
import _mod8965 from "module_8965" /* 8965 */;
import "module_5142";
import module_5142_mod from "module_5142" /* 5142 */;

let items1;
let module_5142;
let obj2;
let oneOfType;
const items = ["phoneNumber", "link", "address", "calendarEvent", "none", "all"];
const obj = { autoCapitalize: module_5142.oneOf(["none", "sentences", "words", "characters"]), autoCompleteType: module_5142.oneOf(["cc-csc", "cc-exp", "cc-exp-month", "cc-exp-year", "cc-number", "email", "name", "password", "postal-code", "street-address", "tel", "username", "off"]), autoCorrect: module_5142.bool, spellCheck: module_5142.bool, autoFocus: module_5142.bool, allowFontScaling: module_5142.bool, maxFontSizeMultiplier: module_5142.number, editable: module_5142.bool, keyboardType: module_5142.oneOf(["default", "email-address", "numeric", "phone-pad", "number-pad", "ascii-capable", "numbers-and-punctuation", "url", "name-phone-pad", "decimal-pad", "twitter", "web-search", "ascii-capable-number-pad", "visible-password"]), keyboardAppearance: module_5142.oneOf(["default", "light", "dark"]), returnKeyType: module_5142.oneOf(["done", "go", "next", "search", "send", "none", "previous", "default", "emergency-call", "google", "join", "route", "yahoo"]), returnKeyLabel: module_5142.string, maxLength: module_5142.number, numberOfLines: module_5142.number, disableFullscreenUI: module_5142.bool, enablesReturnKeyAutomatically: module_5142.bool, multiline: module_5142.bool, textBreakStrategy: module_5142.oneOf(["simple", "highQuality", "balanced"]), onBlur: module_5142.func, onFocus: module_5142.func, onChange: module_5142.func, onChangeText: module_5142.func, onContentSizeChange: module_5142.func, onTextInput: module_5142.func, onEndEditing: module_5142.func, onSelectionChange: module_5142.func, onSubmitEditing: module_5142.func, onKeyPress: module_5142.func, onLayout: module_5142.func, onScroll: module_5142.func, placeholder: module_5142.string, placeholderTextColor: normalizeColor, scrollEnabled: module_5142.bool, secureTextEntry: module_5142.bool, selectionColor: normalizeColor, selection: module_5142.shape(obj2), value: module_5142.string, defaultValue: module_5142.string, clearButtonMode: module_5142.oneOf(["never", "while-editing", "unless-editing", "always"]), clearTextOnFocus: module_5142.bool, selectTextOnFocus: module_5142.bool, blurOnSubmit: module_5142.bool, style: _mod8965.style, underlineColorAndroid: normalizeColor, inlineImageLeft: module_5142.string, inlineImagePadding: module_5142.number, rejectResponderTermination: module_5142.bool, dataDetectorTypes: oneOfType(items1), caretHidden: module_5142.bool, contextMenuHidden: module_5142.bool, inputAccessoryViewID: module_5142.string, textContentType: module_5142.oneOf(["none", "URL", "addressCity", "addressCityAndState", "addressState", "countryName", "creditCardNumber", "emailAddress", "familyName", "fullStreetAddress", "givenName", "jobTitle", "location", "middleName", "name", "namePrefix", "nameSuffix", "nickname", "organizationName", "postalCode", "streetAddressLine1", "streetAddressLine2", "sublocality", "telephoneNumber", "username", "password", "newPassword", "oneTimeCode"]), showSoftInputOnFocus: module_5142.bool };
const module_8954 = Object.assign(_mod8954);
module_5142 = module_5142_mod;
obj2 = { start: module_5142.number.isRequired, end: module_5142.number };
module_5142 = module_5142_mod;
oneOfType = module_5142.oneOfType;
module_5142 = module_5142_mod;
items1 = [module_5142.oneOf(items), ];
module_5142 = module_5142_mod;
const arrayOf = module_5142.arrayOf;
module_5142 = module_5142_mod;
items1[1] = arrayOf(module_5142.oneOf(items));
module_5142 = module_5142_mod;

export default obj;
