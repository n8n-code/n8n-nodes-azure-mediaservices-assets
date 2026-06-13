import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureMediaservicesAssetsApi implements ICredentialType {
        name = 'N8nDevAzureMediaservicesAssetsApi';

        displayName = 'Azure Mediaservices Assets API';

        icon: Icon = { light: 'file:../nodes/AzureMediaservicesAssets/azure-mediaservices-assets.png', dark: 'file:../nodes/AzureMediaservicesAssets/azure-mediaservices-assets.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Mediaservices Assets API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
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


}
