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
	const req: RequestInit = {
		headers: { Authorization: `Bearer ${credentials.accessToken}` },
	};
	const response = await fetch(`${baseUrl}/purchases/v2`, req);
	if (response.status !== 200) {
		throw new ApiError(
			`API Error: ${response.statusText}`,
			await getApiErrorInfo(response),
		);
	}

	const json = await response.json();
	return json as PurchasesList;
};
