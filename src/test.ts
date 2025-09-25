export const test = (output: number, expected: number): void => {
  const passed = output === expected;
  if (passed) {
    console.log(`\x1b[32m✅ Test Passed → Output: ${output}\x1b[0m`);
  } else {
    console.log(`\x1b[31m❌ Test Failed → Output: ${output}, Expected: ${expected}\x1b[0m`);
  }
};