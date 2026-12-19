// Turns `:::info`, `:::tip`, `:::warning` and `:::danger` blocks in Markdown
// into <aside class="callout callout-{type}"> boxes.
// Optional custom title: `:::tip[Pro tip]`.
import { defineMdastPlugin } from 'satteri';

const TITLES = { info: 'Information', tip: 'Tip', warning: 'Warning', danger: 'Danger' };

export const callouts = defineMdastPlugin({
	name: 'callouts',
	containerDirective(node, ctx) {
		const type = TITLES[node.name] ? node.name : 'info';
		const [first, ...rest] = node.children;
		const hasLabel = first?.type === 'paragraph' && first.data?.directiveLabel;
		const title = {
			type: 'paragraph',
			data: { hName: 'p', hProperties: { className: ['callout-title'] } },
			children: hasLabel ? first.children : [{ type: 'text', value: TITLES[type] }],
		};
		ctx.setField(node, 'children', [title, ...(hasLabel ? rest : node.children)]);
		ctx.setField(node, 'data', {
			hName: 'aside',
			hProperties: { className: ['callout', `callout-${type}`], role: 'note' },
		});
	},
});
