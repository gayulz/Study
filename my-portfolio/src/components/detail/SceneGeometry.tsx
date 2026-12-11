import { memo } from "react";
import type { SceneLink, SceneNode } from "../../data/demo.ts";
import { pointString, project, type Point3 } from "../../lib/geometry.ts";

function Box({ x, y, z, width, depth, height }: { x: number; y: number; z: number; width: number; depth: number; height: number }) {
	const faces: Point3[][] = [
		[[x, y + depth, z], [x + width, y + depth, z], [x + width, y + depth, z + height], [x, y + depth, z + height]],
		[[x + width, y, z], [x + width, y + depth, z], [x + width, y + depth, z + height], [x + width, y, z + height]],
		[[x, y, z + height], [x + width, y, z + height], [x + width, y + depth, z + height], [x, y + depth, z + height]],
	];
	return <>{faces.map((face, index) => <polygon key={index} points={pointString(face)} className={`node-shape${index === 2 ? " node-top" : ""}`} fill="var(--fg)" fillOpacity={[.04, .03, .07][index]} />)}</>;
}

function ObjectArt({ node }: { node: SceneNode }) {
	const [x, y] = node.at;
	if (node.kind === "device") return <>
		<Box x={x - .62} y={y - .5} z={.04} width={1.24} depth={1} height={.12} />
		<Box x={x - .52} y={y - .36} z={.2} width={1.04} depth={.14} height={1.2} />
		<Box x={x + .75} y={y - .42} z={.05} width={.24} depth={.36} height={.5} />
		<Box x={x + 1.08} y={y - .15} z={.05} width={.24} depth={.36} height={.4} />
	</>;
	if (node.kind === "server") return <>
		{[0, .48, .96].map((level) => <Box key={level} x={x - .6} y={y - .5} z={level} width={1.2} depth={1} height={.35} />)}
		{[.16, .64].map((z) => <polyline key={z} points={pointString([[x - .35, y + .51, z], [x + .12, y + .51, z]])} className="node-shape" fill="none" />)}
	</>;
	if (node.kind === "database") return <Database x={x} y={y} />;
	if (node.kind === "messenger") return <>
		<Box x={x - .65} y={y - .5} z={0} width={1.3} depth={1} height={.75} />
		<polyline points={pointString([[x - .48, y - .28, .78], [x + .48, y - .28, .78], [x + .48, y + .28, .78], [x - .48, y + .28, .78], [x - .48, y - .28, .78], [x, y + .05, .78], [x + .48, y - .28, .78]])} className="node-shape" fill="none" />
	</>;
	return <><Box x={x - .75} y={y - .25} z={0} width={.25} depth={.5} height={1.35} /><Box x={x + .5} y={y - .25} z={0} width={.25} depth={.5} height={1.35} /><Box x={x - .75} y={y - .25} z={1.35} width={1.5} depth={.5} height={.25} /></>;
}

function Database({ x, y }: { x: number; y: number }) {
	const rx = .57 * 44 * Math.cos(Math.PI / 6);
	const ry = rx / Math.sqrt(3);
	return <>{[0, .3, .6].map((level) => {
		const [cx, cy] = project(x, y, level);
		return <g key={level}><path d={`M ${cx - rx} ${cy} v ${-.23 * 44} a ${rx} ${ry} 0 0 0 ${rx * 2} 0 v ${.23 * 44} a ${rx} ${ry} 0 0 1 ${-rx * 2} 0`} className="node-shape" fill="var(--fg)" fillOpacity=".04" /><ellipse cx={cx} cy={cy - .23 * 44} rx={rx} ry={ry} className="node-shape node-top" fill="var(--fg)" fillOpacity=".07" /></g>;
	})}</>;
}

function SceneObject({ node, active, blocked }: { node: SceneNode; active: boolean; blocked: boolean }) {
	const [x, y] = project(node.at[0], node.at[1], 1.95);
	return <g className={`node${active ? " active" : ""}${blocked ? " blocked" : ""}`} data-node-id={node.id}>
		<g className="node-art"><ObjectArt node={node} /></g>
		<g className="node-label"><rect className="node-label-bg" /><text x="6" y="18" className="node-name">{node.label}</text><text x="6" y="36" className="node-sub">{node.sub}</text></g>
		<g className="block-cross" display={blocked ? "inline" : "none"} stroke="var(--danger)" strokeWidth="1.5" strokeLinecap="round"><line x1={x - 6} y1={y - 6} x2={x + 6} y2={y + 6} /><line x1={x + 6} y1={y - 6} x2={x - 6} y2={y + 6} /></g>
	</g>;
}

export const SceneGeometry = memo(function SceneGeometry({ nodes, links, linkId, fromId, toId, blocked }: { nodes: SceneNode[]; links: SceneLink[]; linkId?: string; fromId?: string; toId?: string; blocked: boolean }) {
	return <>
		<g className="ground">{Array.from({ length: 19 }, (_, index) => index - 4).map((index) => <g key={index}>
			<polyline points={pointString([[index, -4, 0], [index, 10, 0]])} /><polyline points={pointString([[-4, index, 0], [14, index, 0]])} />
		</g>)}</g>
		{links.map((link) => {
			const from = nodes.find((node) => node.id === link.from)!;
			const to = nodes.find((node) => node.id === link.to)!;
			const d = [from.at, ...link.via, to.at].map(([x, y], index) => `${index ? "L" : "M"} ${project(x, y).join(" ")}`).join(" ");
			return <path key={link.id} d={d} className={`wire${linkId === link.id ? " active" : ""}`} />;
		})}
		{nodes.map((node) => <SceneObject key={node.id} node={node} active={node.id === fromId || node.id === toId} blocked={blocked && node.id === toId} />)}
	</>;
});
