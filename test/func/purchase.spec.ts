import 'dotenv/config';

import { fetchCredentials, fetchPurchases } from '../../src';

import { writeFileSync } from 'node:fs';

describe('Functional tests on built code', () => {
	describe('fetchPurchases', () => {
		test('should retrieve recent purchases', async () => {
			const { CLIENT_ID, API_KEY } = process.env;

			const credentials = await fetchCredentials(
				CLIENT_ID ?? '',
				API_KEY ?? '',
			);

			const purchases = await fetchPurchases(credentials);

			writeFileSync('purchases.json', JSON.stringify(purchases, null, 2));

			// These are both UUIDs.
			expect(purchases.purchases.length).toBe(36);
		});
	});
});
