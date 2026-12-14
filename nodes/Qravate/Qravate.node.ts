import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { elabelDescription } from './resources/elabel';
import { productDescription } from './resources/product';
import { qrCodeDescription } from './resources/qrCode';

export class Qravate implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'QRavate',
		name: 'qravate',
		icon: { light: 'file:../../icons/qravate.svg', dark: 'file:../../icons/qravate.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Manage QRavate dynamic QR codes, GS1 products with their digital product passport link, and wine e-labels',
		defaults: {
			name: 'QRavate',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'qravateApi', required: true }],
		requestDefaults: {
			baseURL: '={{$credentials.baseUrl}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'E-Label', value: 'elabel', description: 'Wine e-label (all plans)' },
					{ name: 'GS1 Product', value: 'product', description: 'GS1 product and its links, such as the digital product passport (all plans)' },
					{ name: 'QR Code', value: 'qrCode', description: 'Dynamic QR code (Essential, Pro and Max plans)' },
				],
				default: 'qrCode',
			},
			...qrCodeDescription,
			...productDescription,
			...elabelDescription,
		],
	};
}
