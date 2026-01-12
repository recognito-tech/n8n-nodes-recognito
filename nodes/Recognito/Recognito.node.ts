import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { importDocumentDescription, importDocumentPreSend } from './resources/documents/importDocument';
import { getProjects } from './listSearch/getProjects';


export class Recognito implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Recognito',
		name: 'recognito',
		icon: 'file:../../icons/recognito.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Interact with the Recognito API',
		defaults: {
			name: 'Recognito',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'recognitoApi', required: true }],
		requestDefaults: {
			baseURL: 'https://apiv2.recognito.io/api',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Document',
						value: 'document',
					},
				],
				default: 'document',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Import Document From File',
						value: 'importDocument',
						description: 'Import a binary file into an inbox and extract structured data',
						action: 'Import document',
						routing: {
							send: {
								preSend: [importDocumentPreSend],
							},
						},
					},
				],
				default: 'importDocument',
			},
			...importDocumentDescription,
		],
	};
	methods = {
		listSearch: {
			getProjects,
		},
	};
}
