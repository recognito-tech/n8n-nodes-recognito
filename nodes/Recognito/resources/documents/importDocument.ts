import type { INodeProperties, IDataObject, PreSendAction } from 'n8n-workflow';
// import { inboxSelect } from '../../shared/descriptions';
declare const Buffer: {
	from(data: string, encoding?: string): Uint8Array;
	concat(arrays: Uint8Array[]): Uint8Array;
};

const showOnlyForImportDocument = {
	operation: ['importDocument'],
};

export const importDocumentDescription: INodeProperties[] = [
    {
        displayName: 'Project',
        name: 'project',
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
        ],
        displayOptions: { show: showOnlyForImportDocument },
    },
	{
		displayName: 'Document File (Binary)',
		description:
			'The name of the binary property from a previous node that contains the document file to parse. Enter the property name that holds the binary data (e.g., "data").',
		name: 'fileBinary',
		type: 'string',
		default: 'data',
		required: true,
		displayOptions: { show: showOnlyForImportDocument },
	},
];

export const importDocumentPreSend: PreSendAction = async function (this, requestOptions) {
	// Get inbox ID from resourceLocator
	const projectParam = this.getNodeParameter('project', 0) as
		| { __rl: true; value: string }
		| { value: string }
		| string;

	const projectUuid = typeof projectParam === 'string' ? projectParam : projectParam?.value || '';

	requestOptions.method = 'POST';
	requestOptions.url = `/v1/n8n/projects/${projectUuid}/documents`;

	const fileBinaryProperty = this.getNodeParameter('fileBinary') as string;
	const binaryMetadata = this.helpers.assertBinaryData(fileBinaryProperty, 0);
	const binaryBuffer = await this.helpers.getBinaryDataBuffer(fileBinaryProperty, 0);

	const payload = this.getNodeParameter('payload', 0, {}) as IDataObject;
	const filename = binaryMetadata.fileName || 'document';

	const additionalFields: Record<string, string> = {};
	if (Object.keys(payload).length > 0) {
		additionalFields.payload = JSON.stringify(payload);
	}

	const { body, contentType } = createMultipartBody(
		{
			value: binaryBuffer,
			filename,
			contentType: binaryMetadata.mimeType,
		},
		Object.keys(additionalFields).length > 0 ? additionalFields : undefined,
	);

	requestOptions.body = body;
	requestOptions.headers = {
		...requestOptions.headers,
		'Content-Type': contentType,
	};

	return requestOptions;
};


export function createMultipartBody(
	file: { value: Uint8Array; filename: string; contentType?: string },
	fields?: Record<string, string>,
): { body: Uint8Array; contentType: string } {
	const boundary = `----n8n-${Date.now()}-${Math.random().toString(36).substring(2, 15)}`;
	const parts: Uint8Array[] = [];

	// Add file field
	parts.push(Buffer.from(`--${boundary}\r\n`, 'utf-8'));
	parts.push(
		Buffer.from(
			`Content-Disposition: form-data; name="file"; filename="${file.filename}"\r\n`,
			'utf-8',
		),
	);
	if (file.contentType) {
		parts.push(Buffer.from(`Content-Type: ${file.contentType}\r\n`, 'utf-8'));
	}
	parts.push(Buffer.from('\r\n', 'utf-8'));
	parts.push(file.value);
	parts.push(Buffer.from('\r\n', 'utf-8'));

	// Add additional fields if provided
	if (fields) {
		for (const [key, value] of Object.entries(fields)) {
			parts.push(Buffer.from(`--${boundary}\r\n`, 'utf-8'));
			parts.push(Buffer.from(`Content-Disposition: form-data; name="${key}"\r\n\r\n`, 'utf-8'));
			parts.push(Buffer.from(value, 'utf-8'));
			parts.push(Buffer.from('\r\n', 'utf-8'));
		}
	}

	// Close boundary
	parts.push(Buffer.from(`--${boundary}--\r\n`, 'utf-8'));

	return {
		body: Buffer.concat(parts),
		contentType: `multipart/form-data; boundary=${boundary}`,
	};
}