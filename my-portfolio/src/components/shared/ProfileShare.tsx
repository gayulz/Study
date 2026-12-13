import { useRef, useState } from "react";
import { canShareProfile, profile } from "../../lib/share.ts";
import { Icon } from "./Icon.tsx";

export function ProfileShare({ onOpen }: { onOpen: () => void }) {
	const dialog = useRef<HTMLDialogElement>(null);
	const address = useRef<HTMLInputElement>(null);
	const [message, setMessage] = useState("");
	const [apps, setApps] = useState(false);

	function open() {
		onOpen();
		setMessage("");
		setApps(canShareProfile(navigator));
		dialog.current?.showModal();
	}

	async function copy() {
		try {
			await navigator.clipboard.writeText(profile.url);
			setMessage("링크를 복사했습니다. 원하는 대화에 붙여 넣으세요.");
		} catch {
			address.current?.focus();
			address.current?.select();
			setMessage("자동 복사가 차단됐습니다. 선택된 주소를 직접 복사해 주세요.");
		}
	}

	async function share() {
		setMessage("");
		try {
			await navigator.share(profile);
			dialog.current?.close();
		} catch (error) {
			if (error instanceof Error && error.name === "AbortError") return;
			setMessage("공유창을 열 수 없습니다. 링크를 복사해 보내세요.");
		}
	}

	return <>
		<button type="button" className="share-trigger" aria-label="프로필 공유" title="프로필 공유" aria-haspopup="dialog" onClick={open}>
			<Icon name="share" />
		</button>
		<dialog ref={dialog} className="share-dialog paper" aria-labelledby="share-heading" onClick={(event) => {
			if (event.target === event.currentTarget) event.currentTarget.close();
		}}>
			<div className="share-content">
				<div className="share-heading">
					<h2 id="share-heading">프로필 공유</h2>
					<button type="button" aria-label="닫기" onClick={() => dialog.current?.close()}><Icon name="cross" /></button>
				</div>
				<img src="/profile-share.jpg" alt={profile.title} width="1200" height="630" loading="lazy" />
				<div className="share-address">
					<input ref={address} aria-label="포트폴리오 주소" readOnly value={profile.url} onClick={(event) => event.currentTarget.select()} />
					<button type="button" onClick={copy}>링크 복사</button>
				</div>
				{apps && <button type="button" className="share-apps" onClick={share}><Icon name="share" />앱으로 공유</button>}
				<p className="small" role="status">{message || (apps ? "공유창에서 카카오톡이나 메시지를 선택하세요." : "링크를 복사해 카카오톡이나 메시지에 붙여 넣으세요.")}</p>
			</div>
		</dialog>
	</>;
}
