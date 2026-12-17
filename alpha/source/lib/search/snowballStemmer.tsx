// Module ID: 19819
// Function ID: 19820
// Name: snowballStemmer
// Dependencies: [19820, 2]
// Exports: snowballStem

// Module 19819 (snowballStemmer)
import stem from "stem" /* 19820 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
