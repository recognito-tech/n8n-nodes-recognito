import type { INodeProperties } from 'n8n-workflow';

export const triggerProperties: INodeProperties[] = [
    {
        displayName: 'Project',
        name: 'project',
        description: 'Select the project to receive webhook events from',
        type: 'resourceLocator',
        default: { mode: 'list', value: '' },
        required: true,
        modes: [
            {
                displayName: 'Project',
                name: 'list',
                type: 'list',
                placeholder: 'Select a project...',
                typeOptions: {
                    searchListMethod: 'getProjects',
                    searchable: true,
                    searchFilterRequired: false,
                },
            },
        ]
	},
];