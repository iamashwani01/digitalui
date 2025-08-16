/** @type {import('jest').Config} */
export default {
	testEnvironment: 'node',
	transform: {
		'^.+\\.(t|j)sx?$': ['ts-jest', { tsconfig: 'tsconfig.json' }],
	},
	moduleFileExtensions: ['ts', 'js'],
	testMatch: ['**/__tests__/**/*.unit.test.ts'],
}