import { ZettleError, getZettleErrorInfo } from './zettle-error';

export interface Credentials {
	clientId: string;
	apiKey: string;
	accessToken: string;
	accessTokenExpires: number;
}

export interface ZettleFetchOptions {
	credentials?: Credentials;
	headers?: Record<string, string>;
	method?: 'GET' | 'POST';
	body?: string;
	params?: Record<string, string>;
}

/**
 * Fetch from the Zettle API.
 *
 * @param url API URL.
 * @param options Options for this request.
 * @returns Response object.
 */
export const zettleFetch = async (
	url: string,
	options: ZettleFetchOptions,
): Promise<Response> => {
	// Set the authorization header if we have the credentials.
	const headers: HeadersInit = options.credentials
		? {
				Authorization: `Bearer ${options.credentials.accessToken}`,
			}
		: {};

	// Set any specified headers.
	Object.assign(headers, options.headers);

	const req: RequestInit = {
		mode: 'cors',
		method: options.method ?? 'GET',
		headers,
	};

	// Deal with params.
	if (options.params) {
		if (req.method === 'GET') {
			// Add query string.
			url = `${url}?${new URLSearchParams(options.params)}`;
		} else {
			// Add form params.
			req.body = new URLSearchParams(options.params).toString();
		}
	}

	const response = await fetch(url, req);

	if (response.status !== 200) {
		throw new ZettleError(
			`API Error: ${response.statusText}`,
			await getZettleErrorInfo(response),
		);
	}

	return response;
};
