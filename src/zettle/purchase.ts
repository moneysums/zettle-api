import { zettleFetch, type Credentials } from './zettle-fetch';

export interface Purchase {
	uuid: string;
	organizationUuid: string;
}

export interface PurchasesList {
	purchases: Purchase[];
	firstPurchaseHash: string;
	lastPurchaseHash: string;
	linkUrls: string[];
}

export interface ListPurchasesOptions {
	lastPurchaseHash?: string;
	/** For example "2020-01-01", "2020-01-01T17:00" */
	startDate?: string;
	/** For example "2020-01-01", "2020-01-01T17:00" */
	endDate?: string;
	/** Maximum number to retrieve (1-1000) */
	limit?: number;
	/** Set to true for most recent items first */
	descending?: boolean;
}

const baseUrl = 'https://purchase.izettle.com';

/**
 * Fetch a list of purchases.
 *
 * @param credentials
 * @returns
 */
export const fetchPurchases = async (
	credentials: Credentials,
): Promise<PurchasesList> => {
	const response = await zettleFetch(`${baseUrl}/purchases/v2`, {
		credentials,
		// params: { limit: '10' },
	});

	const json = await response.json();
	return json as PurchasesList;
};
