import {
	NodeConnectionTypes,
	type INodeType,
	type INodeTypeDescription,
	type IWebhookFunctions,
	type IWebhookResponseData,
	type INodeExecutionData,
} from 'n8n-workflow';
import { triggerProperties } from './triggerProperties';
import { checkExists, create, deleteWebhookIntegration } from './webhooks/webhookIntegration';
import { getProjects } from '../Recognito/listSearch/getProjects';

export class RecognitoTrigger implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Recognito Trigger',
		name: 'recognitoTrigger',
		icon: 'file:../../icons/recognito.svg',
		group: ['trigger'],
		version: 1,
		description: 'Trigger workflow when events occur in Recognito',
		defaults: {
			name: 'Recognito Trigger',
		},
		inputs: [],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'recognitoApi',
				required: true,
			},
		],
		webhooks: [
			{
				name: 'default',
				httpMethod: 'POST',
				responseMode: 'onReceived',
				path: 'webhook',
			},
		],
		properties: [
			{
				displayName: 'Trigger Event',
				name: 'trigger',
				type: 'options',
				required: true,
				description: 'Select when to fire the trigger',
				default: 'document_analysed',
				options: [
					{ name: 'Document Analysed', value: 'document_analysed' },
					{ name: 'Document Validated', value: 'document_validated' },
				],
			},
			...triggerProperties,
		],
		usableAsTool: true,
	};

	methods = {
		listSearch: {
			getProjects,
		},
	};

	webhookMethods = {
		default: {
			checkExists,
			create,
			delete: deleteWebhookIntegration,
		},
	};

	async webhook(this: IWebhookFunctions): Promise<IWebhookResponseData> {
		const bodyData = this.getBodyData();

		// Return the webhook payload as workflow data
		const returnData: INodeExecutionData[] = [{ json: bodyData }];
		return {
			workflowData: [returnData],
		};
	}
}

// Ensure the class is available as both named and default export for compatibility
export default RecognitoTrigger;