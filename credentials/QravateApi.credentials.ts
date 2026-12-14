import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class QravateApi implements ICredentialType {
	name = 'qravateApi';

	displayName = 'QRavate API';

	icon: Icon = { light: 'file:../icons/qravate.svg', dark: 'file:../icons/qravate.dark.svg' };

	documentationUrl = 'https://github.com/QRavate/n8n-nodes-qravate?tab=readme-ov-file#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description:
				'Starts with sk_. Create it in your QRavate account, under Integrations → API and webhooks. Every plan: GS1 products and e-labels. From the Essential plan: QR codes and triggers too.',
		},
		{
			displayName: 'API URL',
			name: 'baseUrl',
			type: 'string',
			default: 'https://www.qravate.com/api/v1',
			description: 'Leave the default value unless QRavate support tells you otherwise',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	// The Products space answers on every plan, so the test works from the Free plan.
	test: ICredentialTestRequest = {
		request: {
			baseURL: '={{$credentials.baseUrl.replace("/api/v1", "/api/integrations/v1")}}',
			url: '/connection',
		},
	};
}
