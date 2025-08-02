export interface ApiErrorInfo {
	response?: Response;
	json?: unknown;
	[k: string]: unknown;
}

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

export class ZettleApiClient {
	readonly baseUrl = 'https://oauth.zettle.com';

	readonly clientId: string;
	readonly apiKey: string;
	protected _accessToken: string = '';
	protected _accessTokenExpires: number = 0;

	/**
	 * Create a Zettle client with API key assertion grant.
	 *
	 * @param clientId App or Zettle customer ID.
	 * @param apiKey   API key set by customer.
	 */
	constructor(clientId: string, apiKey: string) {
		this.clientId = clientId;
		this.apiKey = apiKey;
	}

	get accessToken() {
		return this._accessToken;
	}

	get accessTokenExpires() {
		return this._accessTokenExpires;
	}

	/**
	 * Get a token to access a Zettle customer's account.
	 *
	 * @param clientId App or Zettle customer ID.
	 * @param apiKey   API key set by customer.
	 */
	async getAccessToken(): Promise<void> {
		const body = `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&client_id=${this.clientId}&assertion=${this.apiKey}`;
		const req: RequestInit = {
			method: 'POST',
			headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
			body,
		};
		const requestTime = new Date().valueOf();
		const response = await fetch(`${this.baseUrl}/token`, req);

		if (response.status !== 200) {
			throw new ApiError(
				`API Error: ${response.statusText}`,
				await getApiErrorInfo(response),
			);
		}

		const json = await response.json();
		this._accessToken = `${json.access_token}`;
		this._accessTokenExpires = requestTime + json.expires_in * 1000;
	}
}

/**
 * Create a Zettle client with API key assertion grant.
 *
 * @param clientId App or Zettle customer ID.
 * @param apiKey   API key set by customer.
 */
export const createApiClient = (clientId: string, apiKey: string) => {
	return new ZettleApiClient(clientId, apiKey);
};
