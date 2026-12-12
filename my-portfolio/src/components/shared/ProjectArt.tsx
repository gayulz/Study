/* 같은 선을 여러 번 겹치되 프로젝트마다 다른 형태를 쓴다. */
function layer(number: string, i: number) {
	switch (number) {
		case "01":
			return <rect x={29 + i * 2.7} y={29 + i * 2.7} width={182 - 5.4 * i} height={182 - 5.4 * i} rx={48 - i} transform={`rotate(${i * 4.4} 120 120)`} />;
		case "02":
			return <path transform={`translate(0 ${i * 5})`} d="M120 16 222 64 120 112 18 64Z" />;
		case "03":
			return <ellipse cx="120" cy="120" rx="101" ry="50" transform={`rotate(${i * 7.5} 120 120)`} />;
		case "04":
			return <path transform={`translate(0 ${i * 4})`} d="M12 116C92 119 41 -20 121 61S162 112 228 25" />;
		default:
			return <ellipse cx="120" cy={34 + i * 7} rx={12 + i * 3.8} ry={6 + i * 1.4} />;
	}
}

export function ProjectArt({ number }: { number: string }) {
	return <svg className="project-art" viewBox="0 0 240 240" aria-hidden="true" fill="none" stroke="currentColor">
		{Array.from({ length: 24 }, (_, i) => <g key={i}>{layer(number, i)}</g>)}
	</svg>;
}
