import {
	NodeConnectionTypes,
	type IDataObject,
	type INodeExecutionData,
	type INodeType,
	type INodeTypeDescription,
	type IPollFunctions,
} from 'n8n-workflow';

type ProductEvent = 'newProduct' | 'newElabel' | 'elabelPublished';

const REQUESTS: Record<ProductEvent, { path: string; key: (item: IDataObject) => string }> = {
	newProduct: { path: '/products?order=recent&limit=50', key: (item) => String(item.gtin) },
	newElabel: { path: '/elabels?limit=100', key: (item) => String(item.id) },
	// Each publication is a new version: the key includes it, so every new version triggers once.
	elabelPublished: { path: '/elabels?status=published&limit=100', key: (item) => `${String(item.id)}-v${String(item.version)}` },
};

/** Keys already seen, kept between polls (bounded). */
const MAX_SEEN = 1000;

export class QravateProductsTrigger implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'QRavate Products Trigger',
		name: 'qravateProductsTrigger',
		icon: { light: 'file:../../icons/qravate.svg', dark: 'file:../../icons/qravate.dark.svg' },
		group: ['trigger'],
		version: 1,
		subtitle: '={{$parameter["event"]}}',
		description: 'Starts the workflow when a GS1 product or a wine e-label is added or published in QRavate (every plan)',
		defaults: {
			name: 'QRavate Products Trigger',
		},
		polling: true,
		inputs: [],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'qravateApi', required: true }],
		properties: [
			{
				displayName: 'Event',
				name: 'event',
				type: 'options',
				default: 'newProduct',
				options: [
					{ name: 'New GS1 Product', value: 'newProduct', description: 'A product is added to your catalogue, with its GS1 QR code' },
					{ name: 'New Wine E-Label', value: 'newElabel', description: 'A wine e-label is created, as a draft or published' },
					{ name: 'Wine E-Label Published', value: 'elabelPublished', description: 'An e-label is published, and again for each new version' },
				],
			},
		],
	};

	async poll(this: IPollFunctions): Promise<INodeExecutionData[][] | null> {
		const event = this.getNodeParameter('event') as ProductEvent;
		const { path, key } = REQUESTS[event];
		const credentials = await this.getCredentials('qravateApi');
		const base = (credentials.baseUrl as string).replace('/api/v1', '/api/integrations/v1');
		const response = (await this.helpers.httpRequestWithAuthentication.call(this, 'qravateApi', {
			method: 'GET',
			url: `${base}${path}`,
			json: true,
		})) as { data?: IDataObject[] };
		const items = response.data ?? [];
		// Manual run: show the latest item, so the workflow can be built.
		if (this.getMode() === 'manual') return items.length ? [this.helpers.returnJsonArray([items[0]])] : null;
		const state = this.getWorkflowStaticData('node') as { seen?: string[] };
		const keys = items.map(key);
		// First poll after activation: remember what exists, trigger nothing.
		if (!state.seen) {
			state.seen = keys.slice(0, MAX_SEEN);
			return null;
		}
		const seen = new Set(state.seen);
		const fresh = items.filter((item) => !seen.has(key(item)));
		state.seen = [...new Set([...keys, ...state.seen])].slice(0, MAX_SEEN);
		return fresh.length ? [this.helpers.returnJsonArray(fresh)] : null;
	}
}
