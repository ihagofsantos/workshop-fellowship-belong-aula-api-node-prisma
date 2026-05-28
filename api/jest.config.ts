/**
 * For a detailed explanation regarding each configuration property, visit:
 * https://jestjs.io/docs/configuration
 */

import type {Config} from 'jest';

const config: Config = {
  preset: 'ts-jest',
  moduleFileExtensions: ["js","ts"],
  clearMocks: true,
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  collectCoverage: true,
  coverageDirectory: "coverage",
  coverageProvider: "v8",
  coverageReporters: [
    "json",
    "text",
    "lcov",
    "clover"
  ],
  coverageThreshold: {
    global: {
      branches: 100,
      functions: 100,
      lines: 100,
      statements: 100
    }
  },
  maxWorkers: "50%",
  testEnvironment: "node",
  rootDir: '.',
  testMatch: ["<rootDir>/test/**/*.test.ts", "<rootDir>/**/*.test.ts"],
  collectCoverageFrom: ["src/**/*.ts"],
  coveragePathIgnorePatterns: [
    "src/shared/database/prisma.ts",
    "src/tests/setup.ts",
    "src/shared/types",
    "server.ts"
  ],
  transform: {
    '^.+\\.(js|jsx)$': ['babel-jest', {
      presets: [
        ['@babel/preset-env', {
          modules: 'commonjs',
          targets: { node: 'current' }
        }]
      ]
    }],
  },
  transformIgnorePatterns: [
    'node_modules/(?!(@faker-js/faker)/)'
  ]
};

export default config;
