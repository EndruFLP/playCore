import { Container, type Application } from 'pixi.js';
import { getLayoutMode } from './Layout';

export class DisplayLayout extends Container {
	protected app: Application;

	constructor(app: Application) {
		super();
		this.app = app;
		this.app.stage.addChild(this);
		this.app.renderer.on('resize', () => this.setLayout());
	}

	protected setLayout() {
		const mode = getLayoutMode(this.app.screen.width, this.app.screen.height);

		if (mode === 'desktop') this.onResizeDesktop();
		if (mode === 'portrait') this.onResizePortrait();
		if (mode === 'mobileLandscape') this.onResizeMobileLandscape();
		if (mode === 'mobilePortrait') this.onResizeMobilePortrait();
	}

	protected onResizeDesktop() {}
	protected onResizePortrait() {}
	protected onResizeMobileLandscape() {}
	protected onResizeMobilePortrait() {}
}
