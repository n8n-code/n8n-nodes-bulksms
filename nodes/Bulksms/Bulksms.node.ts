import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { blockedNumbersDescription } from './resources/blocked-numbers';
import { creditsDescription } from './resources/credits';
import { messageDescription } from './resources/message';
import { profileDescription } from './resources/profile';
import { attachmentsDescription } from './resources/attachments';
import { webhooksDescription } from './resources/webhooks';

export class Bulksms implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Bulksms',
                name: 'N8nDevBulksms',
                icon: { light: 'file:./bulksms.svg', dark: 'file:./bulksms.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Overview',
                defaults: { name: 'Bulksms' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevBulksmsApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Blocked Numbers",
					"value": "Blocked Numbers",
					"description": ""
				},
				{
					"name": "Credits",
					"value": "Credits",
					"description": ""
				},
				{
					"name": "Message",
					"value": "Message",
					"description": ""
				},
				{
					"name": "Profile",
					"value": "Profile",
					"description": ""
				},
				{
					"name": "Attachments",
					"value": "Attachments",
					"description": ""
				},
				{
					"name": "Webhooks",
					"value": "Webhooks",
					"description": ""
				}
			],
			"default": ""
		},
		...blockedNumbersDescription,
		...creditsDescription,
		...messageDescription,
		...profileDescription,
		...attachmentsDescription,
		...webhooksDescription
                ],
        };
}
