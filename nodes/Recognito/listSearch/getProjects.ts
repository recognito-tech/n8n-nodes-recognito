import {
	ILoadOptionsFunctions,
	INodeListSearchResult,
	INodeListSearchItems,
	NodeOperationError,
} from 'n8n-workflow';
import { recognitoApiRequest } from '../utils/api';

type ProjectSearchItem = {
	uuid: string;
	name: string;
};

type ProjectSearchResponse = {
	projects: ProjectSearchItem[];
};

export async function getProjects(
	this: ILoadOptionsFunctions,
	filter?: string,
	paginationToken?: string,
): Promise<INodeListSearchResult> {
	const page = paginationToken ? +paginationToken : 1;
	const per_page = 100;

	let responseData: ProjectSearchResponse = {
		projects: [],
	};

	try {
		responseData = await recognitoApiRequest.call(this, 'GET', '/v1/n8n/projects', {
			q: filter,
			page,
			per_page,
		});
	} catch {
		throw new NodeOperationError(this.getNode(), 'Failed to fetch projects')
	}

	const results: INodeListSearchItems[] = responseData.projects.map((item: ProjectSearchItem) => ({
		name: item.name,
		value: item.uuid,
	}));

	return { results };
}