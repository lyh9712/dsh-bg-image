window.__ModuleLoader__.load({
	id: "@local/dsh-bg-image",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

		let react = require("react");
		let { defineStore } = require("@deepseek-ai/dsh-client-runtime/client");

		// ═══════════════════════════════════════════════════════════════════
		//  常量
		// ═══════════════════════════════════════════════════════════════════
		/** 设置行唯一 id。 */
		const ROW_ID = "bg-image";
		/** 多语言命名空间。 */
		const NS = "ui-bg-image";
		/**
		 * 持久化键。背景设置存在浏览器 localStorage：
		 * 宿主 settings 平面（settings.yaml）对浏览器只暴露一个硬编码命名空间
		 * 白名单（dsh-host-apiproxy 的 WEB_SETTINGS_NAMESPACES），第三方插件
		 * 无法扩展；localStorage 纯客户端、零宿主改动，重启服务后依然保留。
		 */
		const STORE_KEY = "dsh.bg-image.v2";
		/** 内置示例图（深蓝渐变）。 */
		const SAMPLE_IMAGE = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%22900%22%20viewBox%3D%220%200%201600%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22a%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%230b1026%22%2F%3E%3Cstop%20offset%3D%220.5%22%20stop-color%3D%22%231b2450%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%230e1633%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22b%22%20cx%3D%220.28%22%20cy%3D%220.22%22%20r%3D%220.75%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%233b5bdb%22%20stop-opacity%3D%220.55%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233b5bdb%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3CradialGradient%20id%3D%22c%22%20cx%3D%220.82%22%20cy%3D%220.85%22%20r%3D%220.8%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%237c3aed%22%20stop-opacity%3D%220.4%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%237c3aed%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22url%28%23a%29%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22url%28%23b%29%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22url%28%23c%29%22%2F%3E%3C%2Fsvg%3E";
		const DEFAULT_OPACITY = 82;
		const DEFAULT_BLUR = 16;

		// ═══════════════════════════════════════════════════════════════════
		//  localStorage 持久化
		// ═══════════════════════════════════════════════════════════════════
		/** 读取持久化的设置段；空 image 表示使用内置示例图。 */
		function loadSection() {
			try {
				const raw = localStorage.getItem(STORE_KEY);
				if (!raw) return {};
				const parsed = JSON.parse(raw);
				return parsed && typeof parsed === "object" ? parsed : {};
			} catch {
				return {};
			}
		}
		/** 深合并写回（image/opacity/blur）。 */
		function saveSection(patch) {
			const next = Object.assign({}, loadSection(), patch);
			try {
				localStorage.setItem(STORE_KEY, JSON.stringify(next));
			} catch {
				/* 存储满/不可用时静默失败，仅本次会话不持久 */
			}
			return next;
		}
		/** 清除设置，回到默认。 */
		function clearSection() {
			try {
				localStorage.removeItem(STORE_KEY);
			} catch {}
		}

		// ═══════════════════════════════════════════════════════════════════
		//  CSS 生成
		// ═══════════════════════════════════════════════════════════════════
		/** 空 image 表示"使用内置示例图"。 */
		function effectiveImage(section) {
			return section && section.image ? section.image : SAMPLE_IMAGE;
		}
		/** 由设置生成整份样式文本（壁纸 + 磨砂层 + 半透明面板 + 设置行 UI 样式）。 */
		function buildCss(image, opacity, blur) {
			const url = `url("${image}")`;
			const blurFilter = blur > 0 ? `blur(${blur}px) saturate(1.25)` : "none";
			const panel = Math.max(50, Math.min(100, opacity));
			const details = Math.min(100, panel + 3);
			return `
/* ── 背景图插件 @local/dsh-bg-image 生成的样式 ── */
html, body {
	background-image: ${url} !important;
	background-size: cover !important;
	background-position: center !important;
	background-repeat: no-repeat !important;
	background-attachment: fixed !important;
}
.pI_x6G_frame {
	background-color: transparent !important;
}
.pI_x6G_frame::before {
	content: "";
	position: absolute;
	inset: 0;
	z-index: -1;
	pointer-events: none;
	background-image: ${url} !important;
	background-size: cover !important;
	background-position: center !important;
	background-repeat: no-repeat !important;
	filter: ${blurFilter} !important;
}
.pI_x6G_sidebarCol,
.hHd-Xa_root {
	background-color: color-mix(in srgb, var(--dsw-specific-sidebar-fill) ${panel}%, transparent) !important;
}
/* 新建会话按钮融入磨砂背景（消除侧边栏里的白色块） */
.hHd-Xa_newSession {
	background-color: color-mix(in srgb, var(--dsw-alias-button-elevated-fill) ${panel}%, transparent) !important;
	border-color: color-mix(in srgb, var(--dsw-alias-border-l2) 65%, transparent) !important;
}
.hHd-Xa_newSession:hover {
	background-color: color-mix(in srgb, var(--dsw-alias-button-floating-hover) ${panel}%, transparent) !important;
}
.wSkVaW_root {
	background-color: color-mix(in srgb, var(--dsw-alias-bg-base) ${panel}%, transparent) !important;
}
.wSkVaW_root[data-phase="active"] .wSkVaW_composerSeat {
	background: linear-gradient(180deg,
		color-mix(in srgb, var(--dsw-alias-bg-base) 0%, transparent) 0px,
		color-mix(in srgb, var(--dsw-alias-bg-base) ${panel}%, transparent) 36px) !important;
}
.ydkMvW_root {
	background-color: color-mix(in srgb, var(--dsw-alias-bg-base) ${details}%, transparent) !important;
}
@supports not (background: color-mix(in srgb, red 50%, blue)) {
	.pI_x6G_frame::before { display: none !important; }
	.pI_x6G_sidebarCol,
	.hHd-Xa_root {
		background-color: var(--dsw-specific-sidebar-fill) !important;
	}
	.wSkVaW_root,
	.ydkMvW_root {
		background-color: var(--dsw-alias-bg-base) !important;
	}
}
/* ── 设置行 UI ── */
.bgImg_row { display: flex; flex-direction: column; gap: 10px; padding: 4px 0; }
.bgImg_title { font-size: 16px; line-height: 24px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.bgImg_desc { font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-tertiary); margin: 0; }
.bgImg_field { display: flex; flex-direction: column; gap: 6px; padding: 10px 0; border-top: 1px solid var(--dsw-alias-border-l2); }
.bgImg_label { font-size: 13px; line-height: 20px; font-weight: 500; color: var(--dsw-alias-label-secondary); }
.bgImg_inline { display: flex; align-items: center; gap: 8px; }
.bgImg_input {
	flex: 1; min-width: 0; height: 34px; padding: 0 10px; box-sizing: border-box;
	border: 1px solid var(--dsw-alias-border-l2); border-radius: 10px;
	background: var(--dsw-alias-bg-module-platform); color: var(--dsw-alias-label-primary);
	font: inherit; font-size: 13px;
}
.bgImg_button {
	flex: none; height: 34px; padding: 0 14px; border: none; border-radius: 10px;
	background: var(--dsw-alias-brand-primary, #3964fe); color: #fff;
	font: inherit; font-size: 13px; cursor: pointer;
}
.bgImg_button:hover { filter: brightness(1.08); }
.bgImg_fileBtn, .bgImg_reset {
	align-self: flex-start; height: 32px; padding: 0 14px; border-radius: 10px;
	border: 1px solid var(--dsw-alias-border-l2); background: transparent;
	color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; cursor: pointer;
}
.bgImg_fileBtn:hover, .bgImg_reset:hover { background: var(--dsw-alias-interactive-bg-hover); }
.bgImg_slider { flex: 1; min-width: 0; }
.bgImg_value {
	flex: none; min-width: 46px; text-align: right; font-size: 13px;
	color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums;
}
.bgImg_hint { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); margin: 0; }
`;
		}

		// ═══════════════════════════════════════════════════════════════════
		//  设置行 store（镜像当前设置段）
		// ═══════════════════════════════════════════════════════════════════
		function createRowStore() {
			return defineStore({
				init: () => ({
					section: void 0,
					revision: -1
				}),
				actions: {
					sync: (d, section, revision) => {
						if (revision !== void 0 && revision <= d.revision) return;
						d.section = section;
						if (revision !== void 0) d.revision = revision;
					}
				}
			});
		}

		// ═══════════════════════════════════════════════════════════════════
		//  设置行组件
		// ═══════════════════════════════════════════════════════════════════
		/**
		 * 设置 > 通用 里的"背景图"行。
		 * props：t（翻译）、useStore（行状态）、setField/setImage/reset/preview（注入的操作）。
		 */
		function BgImageRow(props) {
			const { t, useStore, setField, setImage, reset, preview } = props;
			const section = useStore((s) => s.section);
			const [url, setUrl] = react.useState("");
			const [opacity, setOpacity] = react.useState(section && section.opacity !== void 0 ? section.opacity : DEFAULT_OPACITY);
			const [blur, setBlur] = react.useState(section && section.blur !== void 0 ? section.blur : DEFAULT_BLUR);
			const [hint, setHint] = react.useState("");
			const fileRef = react.useRef(null);
			const persistTimer = react.useRef(null);
			react.useEffect(() => {
				if (section !== void 0) {
					setOpacity(section.opacity !== void 0 ? section.opacity : DEFAULT_OPACITY);
					setBlur(section.blur !== void 0 ? section.blur : DEFAULT_BLUR);
				}
			}, [section]);
			/** 滑块：本地即时预览 + 400ms 防抖持久化。 */
			const onRange = (field, value) => {
				if (field === "opacity") setOpacity(value);
				else setBlur(value);
				preview({ [field]: value });
				if (persistTimer.current) clearTimeout(persistTimer.current);
				persistTimer.current = setTimeout(() => {
					setField(field, value);
				}, 400);
			};
			const onFile = (e) => {
				const file = e.target.files && e.target.files[0];
				e.target.value = "";
				if (!file) return;
				if (file.size > 3 * 1024 * 1024) {
					setHint(t("file.tooLarge"));
					return;
				}
				const reader = new FileReader();
				reader.onload = () => {
					setHint("");
					setImage(reader.result);
				};
				reader.readAsDataURL(file);
			};
			const applyUrl = () => {
				const value = url.trim();
				if (!value) return;
				setImage(value);
			};
			const h = react.createElement;
			return h("div", { className: "bgImg_row" }, [
				h("div", { className: "bgImg_title" }, t("title")),
				h("p", { className: "bgImg_desc" }, t("desc")),
				// 图片链接
				h("div", { className: "bgImg_field" }, [
					h("label", { className: "bgImg_label" }, t("url.label")),
					h("div", { className: "bgImg_inline" }, [
						h("input", {
							className: "bgImg_input", type: "text", value: url,
							placeholder: t("url.placeholder"),
							onChange: (e) => setUrl(e.target.value),
							onKeyDown: (e) => {
								if (e.key === "Enter") applyUrl();
							}
						}),
						h("button", { className: "bgImg_button", type: "button", onClick: applyUrl }, t("url.apply"))
					])
				]),
				// 本地图片
				h("div", { className: "bgImg_field" }, [
					h("div", { className: "bgImg_inline" }, [
						h("button", { className: "bgImg_fileBtn", type: "button", onClick: () => fileRef.current && fileRef.current.click() }, t("file.pick")),
						h("span", { className: "bgImg_hint" }, t("file.hint"))
					]),
					h("input", { ref: fileRef, type: "file", accept: "image/*", style: { display: "none" }, onChange: onFile })
				]),
				// 面板不透明度
				h("div", { className: "bgImg_field" }, [
					h("label", { className: "bgImg_label" }, t("opacity")),
					h("div", { className: "bgImg_inline" }, [
						h("input", {
							className: "bgImg_slider", type: "range", min: 50, max: 100, value: opacity,
							onInput: (e) => onRange("opacity", Number(e.target.value))
						}),
						h("span", { className: "bgImg_value" }, `${opacity}%`)
					])
				]),
				// 磨砂模糊
				h("div", { className: "bgImg_field" }, [
					h("label", { className: "bgImg_label" }, t("blur")),
					h("div", { className: "bgImg_inline" }, [
						h("input", {
							className: "bgImg_slider", type: "range", min: 0, max: 40, value: blur,
							onInput: (e) => onRange("blur", Number(e.target.value))
						}),
						h("span", { className: "bgImg_value" }, blur > 0 ? `${blur}px` : t("blur.off"))
					])
				]),
				// 恢复默认
				h("div", { className: "bgImg_field" }, [
					h("button", { className: "bgImg_reset", type: "button", onClick: () => reset() }, t("reset"))
				]),
				hint ? h("p", { className: "bgImg_hint" }, hint) : null
			]);
		}

		// ═══════════════════════════════════════════════════════════════════
		//  多语言
		// ═══════════════════════════════════════════════════════════════════
		const zh = {
			"title": "背景图",
			"desc": "自定义整个页面的背景壁纸，侧边栏与聊天区呈半透明磨砂效果。设置保存在当前浏览器。",
			"url.label": "图片链接",
			"url.placeholder": "https://… 或 data:image/…",
			"url.apply": "应用",
			"file.pick": "选择本地图片",
			"file.hint": "图片会内嵌进设置（建议 ≤ 3MB）",
			"file.tooLarge": "图片超过 3MB，请换一张或使用图片链接。",
			"opacity": "面板不透明度",
			"blur": "磨砂模糊",
			"blur.off": "关闭",
			"reset": "恢复默认"
		};
		const en = {
			"title": "Background image",
			"desc": "Customize the page wallpaper; the sidebar and chat area become translucent frosted glass. Settings persist in this browser.",
			"url.label": "Image URL",
			"url.placeholder": "https://… or data:image/…",
			"url.apply": "Apply",
			"file.pick": "Choose local image",
			"file.hint": "Embedded into settings (≤ 3MB recommended)",
			"file.tooLarge": "Image exceeds 3MB — pick another or use a URL.",
			"opacity": "Panel opacity",
			"blur": "Frosted blur",
			"blur.off": "Off",
			"reset": "Restore defaults"
		};

		// ═══════════════════════════════════════════════════════════════════
		//  插件主体
		// ═══════════════════════════════════════════════════════════════════
		/** 客户端 cordis 服务注入清单（bundle 必须导出，否则 ctx 里拿不到这些服务）。 */
		const inject = ["slots", "locale"];

		function apply(ctx) {
			const styleEl = document.createElement("style");
			styleEl.setAttribute("data-plugin", "@local/dsh-bg-image");
			(document.head || document.documentElement).appendChild(styleEl);

			const store = createRowStore();
			let revision = 0;
			let boundActions;
			/** 用当前设置渲染样式 + 同步行 store。 */
			const publish = () => {
				const section = loadSection();
				styleEl.textContent = buildCss(
					effectiveImage(section),
					section.opacity !== void 0 ? section.opacity : DEFAULT_OPACITY,
					section.blur !== void 0 ? section.blur : DEFAULT_BLUR
				);
				if (boundActions) boundActions.sync(section, revision);
			};
			/** 写一个/多个字段并生效。 */
			const write = (patch) => {
				revision += 1;
				saveSection(patch);
				publish();
			};
			/** 恢复默认。 */
			const resetAll = () => {
				revision += 1;
				clearSection();
				publish();
			};
			/** 跨标签页同步。 */
			window.addEventListener("storage", (e) => {
				if (e.key === STORE_KEY) publish();
			});

			// 立即用（可能为空）的持久化设置渲染
			publish();

			const injected = (actions) => {
				boundActions = actions;
				publish();
				return {
					setField: (field, value) => {
						write({ [field]: value });
					},
					setImage: (value) => {
						write({ image: value });
					},
					reset: () => {
						resetAll();
					},
					preview: (patch) => {
						// 预览：只改样式，不持久化
						const current = loadSection();
						const merged = Object.assign({}, current, patch);
						styleEl.textContent = buildCss(
							effectiveImage(merged),
							merged.opacity !== void 0 ? merged.opacity : DEFAULT_OPACITY,
							merged.blur !== void 0 ? merged.blur : DEFAULT_BLUR
						);
					}
				};
			};
			ctx.slots.inject("settings.general.item", () => ctx.slots.register({
				name: "settings.general.item",
				id: ROW_ID,
				order: 20,
				store,
				locale: NS,
				inject: injected
			}, BgImageRow));
			ctx.effect(() => ctx.locale.register(NS, { zh, en }), "ui-bg-image: settings row dictionaries");
		}

		exports.inject = inject;
		exports.apply = apply;
		return module.exports;
	}
});
