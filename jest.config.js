export const preset = 'jest-playwright-preset';
export const testEnvironment = 'jest-playwright-preset';
export const testTimeout = 30000;
export const reporters = [
  'default',
  [
    'jest-junit',
    {
      outputDirectory: './jest-results',
      outputName: 'junit.xml',
    },
  ],
];
