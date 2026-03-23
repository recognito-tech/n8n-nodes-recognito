import { IHookFunctions, NodeOperationError } from 'n8n-workflow';
import { recognitoApiRequest } from '../../Recognito/utils/api';

export async function checkExists(this: IHookFunctions): Promise<boolean> {
	const staticData = this.getWorkflowStaticData('node');
	return !!staticData.integrationId;
}

export async function create(this: IHookFunctions): Promise<boolean> {
const projectParam = this.getNodeParameter('project', 0) as
		| { __rl: true; value: string }
		| { value: string }
		| string;

	const projectUuid = typeof projectParam === 'string' ? projectParam : projectParam?.value || '';

	const webhookUrl = this.getNodeWebhookUrl('default');
	if (!webhookUrl) {
		throw new NodeOperationError(this.getNode(), 'Webhook URL is not available')
	}

	const trigger = (this.getNodeParameter('trigger', 0) as string | undefined) || 'document_analysed';
	const staticData = this.getWorkflowStaticData('node');

	const body: {
		hook_url: string;
		project_uuid: string;
		event: string;
	} = {
		hook_url: webhookUrl,
		project_uuid: projectUuid,
		event: trigger,
	};

	try {
		const response = await recognitoApiRequest.call(this, 'POST', `/v1/n8n/projects/${projectUuid}/integrations`, {}, body);
		if (response && (response as { integrationId?: number }).integrationId) {
			staticData.integrationId = (response as { integrationId: number }).integrationId;
			staticData.projectUuid = projectUuid;
		}
		return true;
	} catch {
		return false;
	}
}

export async function deleteWebhookIntegration(this: IHookFunctions): Promise<boolean> {
	const staticData = this.getWorkflowStaticData('node');
	const integrationId = staticData.integrationId;
	const projectUuid = staticData.projectUuid;
	if (!integrationId || !projectUuid) return true;

	try {
		await recognitoApiRequest.call(
			this,
			'DELETE',
			`/v1/n8n/projects/${projectUuid}/integrations`,
			{},
			{
				integration_id: integrationId,
			},
		);
		return true;
	} catch {
		// If webhook doesn't exist, consider it deleted
		return true;
	}
}