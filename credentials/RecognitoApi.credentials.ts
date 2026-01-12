import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class RecognitoApi implements ICredentialType {
	name = 'recognitoApi';

	displayName = 'Recognito API';
	icon: Icon = 'file:../icons/recognito.svg';

	documentationUrl = 'https://github.com/recognito-tech/n8n-nodes-recognito';

	properties: INodeProperties[] = [
		{
			displayName: 'Access Token',
			name: 'accessToken',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.accessToken}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://apiv2.recognito.io/api',
			url: '/v1/n8n/test-connection',
		},
	};
}
