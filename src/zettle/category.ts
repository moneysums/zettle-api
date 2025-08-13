import { zettleFetch, type Credentials } from './zettle-fetch';

export interface CategoryDao {
	uuid: string;
}

export interface Category {
	uuid: string;
}

const baseUrl = 'https://purchase.izettle.com';

/**
 * Fetch a list of purchases.
 *
 * @param credentials
 * @returns
 */
export const fetchCategories = async (
	credentials: Credentials,
): Promise<Category[]> => {
	const response = await zettleFetch(`${baseUrl}/purchases/v2`, {
		credentials,
		params: { limit: '10' },
	});

	const json = await response.json();
	return json as Category[];
};
