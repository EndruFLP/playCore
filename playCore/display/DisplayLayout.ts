import { Container, type Application } from 'pixi.js';
import { getLayoutMode, type LayoutMode } from './Layout';

export class DisplayLayout extends Container {
	protected app: Application;
	private currentMode: LayoutMode | null = null;
	private resizedOnce = false;

	constructor(app: Application) {
		super();
		this.app = app;
		this.app.stage.addChild(this);
		this.app.renderer.on('resize', () => this.onResize());
	}

	protected onResize() {
		const mode = getLayoutMode(this.app.screen.width, this.app.screen.height);

		if (mode === 'desktop') this.onResizeDesktop();
		if (mode === 'portrait') this.onResizePortrait();
		if (mode === 'mobileLandscape') this.onResizeMobileLandscape();
		if (mode === 'mobilePortrait') this.onResizeMobilePortrait();

		if (this.currentMode !== null && this.currentMode !== mode) {
			this.onDisplayChanged(mode);
		}

		this.currentMode = mode;

		if (!this.resizedOnce) {
			this.resizedOnce = true;
			this.afterResize();
		}
	}

	protected onResizeDesktop() {}
	protected onResizePortrait() {}
	protected onResizeMobileLandscape() {}
	protected onResizeMobilePortrait() {}
	protected onDisplayChanged(_mode: LayoutMode) {}
	protected afterResize() {}

	protected startLayout() {
		this.onResize();
	}
}
