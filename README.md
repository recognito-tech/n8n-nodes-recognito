# Recognito n8n Node

This is an n8n community node. It lets you use Recognito in your n8n workflows.

Recognito is a document processing platform that extracts structured data from various document types like PDFs, images.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/sustainable-use-license/) workflow automation platform.

[Installation](#installation)
[Operations](#operations)
[Credentials](#credentials)
[Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

## Operations

### Recognito actions
- Import document from File
    - use `binaryData` from the previous node to pass the file
    - Example: Send files from any source that contains your files to Recognito system to extract data.

### Recognito triggers
- Document analysed
    - Once a document is analysed in Recognito system, this will trigger a workflow
- Document validated
    - Once a document is validated in Recognito system, this will trigger a workflow

## Credentials

To connect to Recognito with N8N system you need to:

1. Login to Recognito system (https://app.recognito.io)
2. If you don't have any projects yet, create one.
3. Go to Settings -> API keys
4. Create new API key
    - Name: Name of the API key
    - Expiration: Expiration date of the API key
    - Permissions: Select projects and permissions (Upload documents permission is required for Upload document action)
5. Copy API key
6. Paste the API key in the Access token credential setup.


## Resources

* [Recognito](https://recognito.io)
* [Recognito N8N Documentation](https://docs.recognito.io/guides/3rd-party-integrations/n8n.html)
* [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
