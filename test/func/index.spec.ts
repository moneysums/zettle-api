import 'dotenv/config';

import { fetchCredentials, fetchUserInfo } from '../../src';

describe('Functional tests on built code', () => {
	describe('fetchCredentials', () => {
		test('should retrieve a token with the correct keys', async () => {
			const { CLIENT_ID, API_KEY } = process.env;

			const credentials = await fetchCredentials(
				CLIENT_ID ?? '',
				API_KEY ?? '',
			);

			expect(credentials.accessToken.length).toBeGreaterThan(60);
			// Should expire in around 2 hours.
			expect(credentials.accessTokenExpires).toBeGreaterThan(
				new Date().valueOf() + 110 * 60000,
			);
			expect(credentials.accessTokenExpires).toBeLessThan(
				new Date().valueOf() + 130 * 60000,
			);
		});

		test('should fail with an invalid API key', async () => {
			const { CLIENT_ID } = process.env;
			const API_KEY = 'invalid';

			expect.assertions(2);
			try {
				await fetchCredentials(CLIENT_ID ?? '', API_KEY ?? '');
			} catch (err) {
				// eslint-disable-next-line jest/no-conditional-expect
				expect(err.info.json.error).toBe('invalid_grant');
				// eslint-disable-next-line jest/no-conditional-expect
				expect(err.info.json.error_description).toBe('Invalid JWT assertion');
			}
		});

		test('should fail with an invalid client ID', async () => {
			const { API_KEY } = process.env;
			const CLIENT_ID = 'invalid';

			expect.assertions(2);
			try {
				await fetchCredentials(CLIENT_ID ?? '', API_KEY ?? '');
			} catch (err) {
				// eslint-disable-next-line jest/no-conditional-expect
				expect(err.info.json.error).toBe('invalid_client');
				// eslint-disable-next-line jest/no-conditional-expect
				expect(err.info.json.error_description).toBe('Invalid client_id');
			}
		});
	});

	describe('fetchUserInfo', () => {
		test('should retrieve user information', async () => {
			const { CLIENT_ID, API_KEY } = process.env;

			const credentials = await fetchCredentials(
				CLIENT_ID ?? '',
				API_KEY ?? '',
			);

			const userInfo = await fetchUserInfo(credentials);

			console.log(userInfo);
			// These are both UUIDs.
			expect(userInfo.uuid.length).toBe(36);
			expect(userInfo.organizationUuid.length).toBe(36);
		});
	});
});
