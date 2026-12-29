export type LayoutMode = 'desktop' | 'portrait' | 'mobileLandscape' | 'mobilePortrait';

export function getLayoutMode(width: number, height: number): LayoutMode {
	const isPortrait = height > width;
	const isMobile = Math.min(width, height) < 768;

	if (isMobile && isPortrait) return 'mobilePortrait';
	if (isMobile && !isPortrait) return 'mobileLandscape';
	if (!isMobile && isPortrait) return 'portrait';
	return 'desktop';
}
