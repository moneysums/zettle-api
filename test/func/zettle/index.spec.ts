import 'dotenv/config';

import { createApiClient } from '../../../src/zettle/index';

describe('getAccessToken', () => {
	test('should retrieve a token with the correct keys', async () => {
		const { CLIENT_ID, API_KEY } = process.env;

		const client = createApiClient(CLIENT_ID ?? '', API_KEY ?? '');
		await client.getAccessToken();

		expect(client.accessToken.length).toBeGreaterThan(60);
		// Should expire in around 2 hours.
		expect(client.accessTokenExpires).toBeGreaterThan(
			new Date().valueOf() + 110 * 60000,
		);
		expect(client.accessTokenExpires).toBeLessThan(
			new Date().valueOf() + 130 * 60000,
		);
	});

	test('should fail with an invalid API key', async () => {
		const { CLIENT_ID } = process.env;
		const API_KEY = 'invalid';

		expect.assertions(2);
		try {
			const client = createApiClient(CLIENT_ID ?? '', API_KEY ?? '');
			await client.getAccessToken();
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
			const client = createApiClient(CLIENT_ID ?? '', API_KEY ?? '');
			await client.getAccessToken();
		} catch (err) {
			// eslint-disable-next-line jest/no-conditional-expect
			expect(err.info.json.error).toBe('invalid_client');
			// eslint-disable-next-line jest/no-conditional-expect
			expect(err.info.json.error_description).toBe('Invalid client_id');
		}
	});
});
