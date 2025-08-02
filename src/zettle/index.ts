export interface ApiErrorInfo {
	response?: Response;
	json?: unknown;
	[k: string]: unknown;
}

export interface Credentials {
	clientId: string;
	apiKey: string;
	accessToken: string;
	accessTokenExpires: number;
}

const baseUrl = 'https://oauth.zettle.com';

class ApiError extends Error {
	readonly info: ApiErrorInfo;

	constructor(msg: string, info: ApiErrorInfo) {
		super(msg);
		this.info = info;
	}
}

const getApiErrorInfo = async (response: Response): Promise<ApiErrorInfo> => {
	const info: ApiErrorInfo = { response };

	if (response.headers.get('content-type') === 'application/json') {
		info.json = await response.json();
	}
	return info;
};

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
	const body = `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&client_id=${clientId}&assertion=${apiKey}`;
	const req: RequestInit = {
		method: 'POST',
		headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
		body,
	};
	const requestTime = new Date().valueOf();
	const response = await fetch(`${baseUrl}/token`, req);

	if (response.status !== 200) {
		throw new ApiError(
			`API Error: ${response.statusText}`,
			await getApiErrorInfo(response),
		);
	}

	const json = await response.json();
	return {
		clientId,
		apiKey,
		accessToken: `${json.access_token}`,
		accessTokenExpires: requestTime + json.expires_in * 1000,
	};
};
