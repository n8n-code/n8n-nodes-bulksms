import type { INodeProperties } from 'n8n-workflow';

export const creditsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Credits"
					]
				}
			},
			"options": [
				{
					"name": "POST Credit Transfer",
					"value": "POST Credit Transfer",
					"action": "Transfer credits to another account",
					"description": "Before you can use the transfer credits endpoint, the _credit-transfer facility_ must be activated for your account.  You can request activation from `support@bulksms.com`. \n\nThe recipient must be an enabled account that uses the same currency as your account.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/credit/transfer"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /credit/transfer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Credits"
					],
					"operation": [
						"POST Credit Transfer"
					]
				}
			}
		},
		{
			"displayName": "Comment On From",
			"name": "commentOnFrom",
			"type": "string",
			"default": "Tranfer to Bobby",
			"description": "An optional note that will be shown on the credit history of your account.\nThe maximum length of the comment is 100.\n",
			"routing": {
				"send": {
					"property": "commentOnFrom",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Credits"
					],
					"operation": [
						"POST Credit Transfer"
					]
				}
			}
		},
		{
			"displayName": "Comment On To",
			"name": "commentOnTo",
			"type": "string",
			"default": "Tranfer from Danny",
			"description": "An optional note that will be shown on the credit history of the recipient's account.\nThe maximum length of the comment is 100.\n",
			"routing": {
				"send": {
					"property": "commentOnTo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Credits"
					],
					"operation": [
						"POST Credit Transfer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Credits",
			"name": "credits",
			"type": "number",
			"default": 2345,
			"description": "The amount of credits to transfer.\n",
			"routing": {
				"send": {
					"property": "credits",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Credits"
					],
					"operation": [
						"POST Credit Transfer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "To User ID",
			"name": "toUserId",
			"type": "number",
			"default": 2345,
			"description": "The numeric user ID of the account that will receive the credits.\nThe ID must match the username.\n",
			"routing": {
				"send": {
					"property": "toUserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Credits"
					],
					"operation": [
						"POST Credit Transfer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "To Username",
			"name": "toUsername",
			"type": "string",
			"default": "roboto",
			"description": "The username of the account that will receive the credits.\n",
			"routing": {
				"send": {
					"property": "toUsername",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Credits"
					],
					"operation": [
						"POST Credit Transfer"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "The API uses HTTP Basic Auth for authentication.\n\nYou are requested to preemptively provide the `Authorization` header in your requests and not wait until the server has provided a `401 Unauthorized` response.\n\nDoing so will reduce the number of requests required to achieve your goal, which will improve overall performance.\n\nYou authenticate using either the username you supplied when you registered with [BulkSMS](https://www.bulksms.com) or with an _API Token_. API tokens can be created by logging into your account and visiting _Settings &gt; Developer Settings &gt; API Tokens_.\n\n__Important:__\n- Where possible, use an API Token instead of the username and password when writing software against the API.\n\nWhether you use a username or an API Token, the values must be [Base64 encoded](https://en.wikipedia.org/wiki/Base64) before using it in the header.\nFor example, if the username is `Aladdin` and the password is `OpenSesame`, the unencoded header value is `Aladdin:OpenSesame`.  After encoding, the full header becomes\n\n```\nAuthorization: Basic QWxhZGRpbjpPcGVuU2VzYW1l\n```\nWhen using an API token, the value to be encoded will be `<token-id>:<token-secret>`.  These values _before Base64 encoding_ look something like this\n\n`\nBBDE1B476E03498AA768F66A286AABDC-01-B:9jSbVDK20!MXdfRGiIIFu#ffUE8*S\n`\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Credits"
					],
					"operation": [
						"POST Credit Transfer"
					]
				}
			}
		},
];
