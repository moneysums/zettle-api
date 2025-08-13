import { zettleFetch, type Credentials } from './zettle-fetch';

export interface UserInfo {
	uuid: string;
	organizationUuid: string;
}

const baseUrl = 'https://oauth.zettle.com';

/**
 * Create Zettle client credentials with API key assertion grant.
 *
 * @param clientId App or Zettle customer ID.
 * @param apiKey   API key set by customer.
 */
export const fetchCredentials = async (
	clientId: string,
	apiKey: string,
): Promise<Credentials> => {
	const requestTime = new Date().valueOf();

	const response = await zettleFetch(`${baseUrl}/token`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
		params: {
			grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
			client_id: clientId,
			assertion: apiKey,
		},
	});

	const json = await response.json();
	return {
		clientId,
		apiKey,
		accessToken: `${json.access_token}`,
		accessTokenExpires: requestTime + json.expires_in * 1000,
	};
};

/**
 * Fetch information about a user.
 *
 * @param credentials
 * @returns
 */
export const fetchUserInfo = async (
	credentials: Credentials,
): Promise<UserInfo> => {
	const response = await zettleFetch(`${baseUrl}/users/self`, { credentials });

	const json = await response.json();
	return {
		uuid: `${json.uuid}`,
		organizationUuid: `${json.organizationUuid}`,
	};
};
