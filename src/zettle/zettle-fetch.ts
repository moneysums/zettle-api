import { ZettleError, getZettleErrorInfo } from './zettle-error';
import { type Credentials } from './auth';

export interface ZettleFetchOptions {
	credentials?: Credentials;
	headers?: Record<string, string>;
	method?: 'GET' | 'POST';
	body?: string;
}

export const zettleFetch = async (
	url: string,
	options: ZettleFetchOptions,
): Promise<Response> => {
	const headers: HeadersInit = options.credentials
		? {
				Authorization: `Bearer ${options.credentials.accessToken}`,
				...(options.headers ?? {}),
			}
		: { ...(options.headers ?? {}) };
	const req: RequestInit = {
		method: options.method ?? 'GET',
		headers,
		body: options.body ?? null,
	};
	const response = await fetch(url, req);

	if (response.status !== 200) {
		throw new ZettleError(
			`API Error: ${response.statusText}`,
			await getZettleErrorInfo(response),
		);
	}

	return response;
};
