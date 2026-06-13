import type { INodeProperties } from 'n8n-workflow';

export const attachmentsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Attachments"
					]
				}
			},
			"options": [
				{
					"name": "POST Rmm Pre Sign Attachment",
					"value": "POST Rmm Pre Sign Attachment",
					"action": "Upload an attachment via a signed URL",
					"description": "When composing an SMS, you can add SMS attachments by adding a URL to your text. When the recipient clicks on the URL, the attached file will be downloaded and opened on their mobile device.  \n\nThe best way to do this is to store the file on a web server you own and use that URL in the SMS text. This URL will be easily recognisable to your message recipient and ties your message back to your brand or company. \n\nIf that’s not possible, you can use BulkSMS storage to keep the files that you want to attach to your SMS. These files will be deleted after 30 days as per our fair use policy.  \n\nWe recommend you keep this file size below 20 MB, as larger files may be deleted without warning. \n\nTo use the BulkSMS storage, follow these three steps:\n\n**Step 1**: Use your BulkSMS credentials (or your API Token) to request a pre-signed URL.  This is what this `pre-sign-attachment` method is for.  It returns a PreSignInfo object that you will use in the other two steps.\n\n**Step 2**: Upload the file using a standard HTTP `PUT` request. For your `PUT` request, use the value of `putURL` from the PreSignInfo object as the request address.  You also have to add the entries from the `fields` property (of the PreSignInfo object) to the headers of your 'PUT' request. You send the file content as the body of the `PUT` request.\n\n**Step 3**: Now you can use the value of `fetchURL` from the PreSignInfo object in the body of your SMS messages and send those using the usual messaging API (described elsewhere in this document).  If you send the same file to many recipients, it is safe to use the same URL for all of them.\n\nIf you need to, take a closer look at the example program (on the right-hand side) to get a better idea of how to implement this process.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rmm/pre-sign-attachment"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /rmm/pre-sign-attachment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Attachments"
					],
					"operation": [
						"POST Rmm Pre Sign Attachment"
					]
				}
			}
		},
		{
			"displayName": "File Extension",
			"name": "fileExtension",
			"type": "string",
			"default": "pdf",
			"description": "The extension of the file.  Usually related to the media type.",
			"routing": {
				"send": {
					"property": "fileExtension",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Attachments"
					],
					"operation": [
						"POST Rmm Pre Sign Attachment"
					]
				}
			}
		},
		{
			"displayName": "Media Type",
			"name": "mediaType",
			"type": "string",
			"default": "application/pdf",
			"description": "The media type of the file you would like to upload.  If you are not sure what value to use here, check out the standard [list of media types](https://www.iana.org/assignments/media-types/media-types.xhtml).",
			"routing": {
				"send": {
					"property": "mediaType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Attachments"
					],
					"operation": [
						"POST Rmm Pre Sign Attachment"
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
						"Attachments"
					],
					"operation": [
						"POST Rmm Pre Sign Attachment"
					]
				}
			}
		},
];
