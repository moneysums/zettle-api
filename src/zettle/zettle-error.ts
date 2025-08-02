export interface ZettleErrorInfo {
	response?: Response;
	json?: unknown;
	[k: string]: unknown;
}

export const getZettleErrorInfo = async (
	response: Response,
): Promise<ZettleErrorInfo> => {
	const info: ZettleErrorInfo = { response };

	if (response.headers.get('content-type') === 'application/json') {
		info.json = await response.json();
	}
	return info;
};

export class ZettleError extends Error {
	readonly info: ZettleErrorInfo;

	constructor(msg: string, info: ZettleErrorInfo) {
		super(msg);
		this.info = info;
	}
}
