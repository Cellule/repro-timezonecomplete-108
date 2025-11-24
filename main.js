import { DateTime } from 'timezonecomplete';

// The warning about util externalization should appear during build/dev
// when Vite processes the timezonecomplete module

try {
  // Invalid date string parsing
  const dt = DateTime.parse('invalid-date-string', 'UTC');
  console.log('DateTime:', dt.toString());
} catch (error) {
  console.error('Parse error:', error);
}
