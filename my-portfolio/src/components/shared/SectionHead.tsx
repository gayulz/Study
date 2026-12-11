import type { ReactNode } from "react";

export function SectionHead({ number, label, children, description }: {
	number: string; label: string; children: ReactNode; description?: string;
}) {
	return <div className="section-head reveal">
		<div><div className="section-kicker"><span className="section-index">{number}</span><span className="label">{label}</span></div><h2>{children}</h2></div>
		{description && <p>{description}</p>}
	</div>;
}

export function Pills({ items, className = "" }: { items: string[]; className?: string }) {
	return <div className={`pills ${className}`}>{items.map((item) => <span className="pill" key={item}>{item}</span>)}</div>;
}
