// Module ID: 18670
// Function ID: 18671
// Name: startOfYesterday
// Dependencies: []
// Exports: default

// Module 18670 (startOfYesterday)

export default function startOfYesterday() {
  const date = new Date();
  const fullYear = date.getFullYear();
  const month = date.getMonth();
  const date1 = date.getDate();
  const date2 = new Date(0);
  date2.setFullYear(fullYear, month, date1 - 1);
  date2.setHours(0, 0, 0, 0);
  return date2;
};
