import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class BulksmsApi implements ICredentialType {
        name = 'N8nDevBulksmsApi';

        displayName = 'Bulksms API';

        icon: Icon = { light: 'file:../nodes/Bulksms/bulksms.svg', dark: 'file:../nodes/Bulksms/bulksms.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://api.bulksms.com/v1',
                        required: true,
                        placeholder: 'https://api.bulksms.com/v1',
                        description: 'The base URL of your Bulksms API server',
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
