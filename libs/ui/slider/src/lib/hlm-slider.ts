import {
	ChangeDetectionStrategy,
	Component,
	ElementRef,
	inject,
	input,
	PLATFORM_ID,
	viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {
	BrnSlider,
	BrnSliderRange,
	BrnSliderThumb,
	BrnSliderTick,
	BrnSliderTrack,
	injectBrnSlider,
} from '@spartan-ng/brain/slider';

@Component({
	selector: 'hlm-slider, brn-slider[hlm]',
	imports: [BrnSliderThumb, BrnSliderTrack, BrnSliderRange, BrnSliderTick],
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [
		{
			directive: BrnSlider,
			inputs: ['value', 'disabled', 'min', 'max', 'step', 'showTicks'],
			outputs: ['valueChange'],
		},
	],
	host: {
		'[class.flex]': 'true',
		'[class.touch-none]': 'true',
		'[class.select-none]': 'true',
		'[class.items-center]': 'true',
		'[class.relative]': 'true',
		'[class.w-full]': 'orientation() === "horizontal"',
		'[class.py-4]': 'orientation() === "horizontal"',
		'[class.h-full]': 'orientation() === "vertical"',
		'[class.px-4]': 'orientation() === "vertical"',
		'[class.flex-col]': 'orientation() === "vertical"',
		'(mousedown)': 'handleMouseDown($event)',
		'(touchstart)': 'handleTouchStart($event)',
	},
	template: `
		<div
			#track
			brnSliderTrack
			class="bg-muted relative grow overflow-hidden rounded-full"
			[class.h-1.5]="orientation() === 'horizontal'"
			[class.w-full]="orientation() === 'horizontal'"
			[class.w-1.5]="orientation() === 'vertical'"
			[class.h-full]="orientation() === 'vertical'"
		>
			<div
				class="bg-primary absolute inset-inline-start-0"
				[class.h-full]="orientation() === 'horizontal'"
				[class.w-full]="orientation() === 'vertical'"
				[style.width.%]="orientation() === 'horizontal' ? _slider.percentage() : 100"
				[style.height.%]="orientation() === 'vertical' ? _slider.percentage() : 100"
				[style.bottom.px]="0"
				brnSliderRange
			></div>
		</div>

		@if (isBrowser && _slider.showTicks()) {
			<div
				class="pointer-events-none absolute cursor-pointer transition-all"
				[class.-inset-x-px]="orientation() === 'horizontal'"
				[class.top-2]="orientation() === 'horizontal'"
				[class.h-1]="orientation() === 'horizontal'"
				[class.w-full]="orientation() === 'horizontal'"
				[class.-inset-y-px]="orientation() === 'vertical'"
				[class.left-2]="orientation() === 'vertical'"
				[class.w-1]="orientation() === 'vertical'"
				[class.h-full]="orientation() === 'vertical'"
			>
				<div
					*brnSliderTick="let tick; let position = position"
					class="absolute size-1 rounded-full"
					[class.bg-secondary]="tick"
					[class.bg-primary]="!tick"
					[style.inset-inline-start.%]="orientation() === 'horizontal' ? position : undefined"
					[style.bottom.%]="orientation() === 'vertical' ? position : undefined"
				></div>
			</div>
		}

		<span
			class="border-primary bg-background ring-ring/50 absolute block size-4 shrink-0 rounded-full border shadow-sm transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
			[class.top-1/2]="orientation() === 'horizontal'"
			[class.left-1/2]="orientation() === 'vertical'"
			[style.transform]="
				orientation() === 'vertical' ? 'translate(-50%, 50%)' : 'translate(-50%, -50%)'
			"
			[style.inset-inline-start.%]="orientation() === 'horizontal' ? _slider.percentage() : null"
			[style.bottom.%]="orientation() === 'vertical' ? _slider.percentage() : null"
			brnSliderThumb
		></span>
	`,
})
export class HlmSlider {
	protected readonly _slider = injectBrnSlider();
	private readonly _elementRef = inject(ElementRef);
	private readonly _platformId = inject(PLATFORM_ID);
	protected readonly isBrowser = isPlatformBrowser(this._platformId);
	public readonly orientation = input<'horizontal' | 'vertical'>('horizontal');

	protected readonly track = viewChild<ElementRef<HTMLElement>>('track');

	protected handleMouseDown(event: MouseEvent): void {
		if (this.orientation() === 'vertical' && isPlatformBrowser(this._platformId)) {
			event.preventDefault();
			this._updateValueFromEvent(event.clientY);
			const mouseMoveHandler = (e: MouseEvent) => {
				e.preventDefault();
				this._updateValueFromEvent(e.clientY);
			};
			const mouseUpHandler = () => {
				window.removeEventListener('mousemove', mouseMoveHandler);
				window.removeEventListener('mouseup', mouseUpHandler);
			};
			window.addEventListener('mousemove', mouseMoveHandler);
			window.addEventListener('mouseup', mouseUpHandler);
		}
	}

	protected handleTouchStart(event: TouchEvent): void {
		if (this.orientation() === 'vertical' && isPlatformBrowser(this._platformId)) {
			if (event.cancelable) event.preventDefault();
			this._updateValueFromEvent(event.touches[0].clientY);
			const touchMoveHandler = (e: TouchEvent) => {
				if (e.cancelable) e.preventDefault();
				this._updateValueFromEvent(e.touches[0].clientY);
			};
			const touchEndHandler = () => {
				window.removeEventListener('touchmove', touchMoveHandler);
				window.removeEventListener('touchend', touchEndHandler);
			};
			window.addEventListener('touchmove', touchMoveHandler, { passive: false });
			window.addEventListener('touchend', touchEndHandler);
		}
	}

	private _updateValueFromEvent(clientY: number): void {
		const trackElement = this.track()?.nativeElement;
		if (!trackElement || this._slider.disabled()) return;

		const rect = trackElement.getBoundingClientRect();
		const percentage = Math.max(0, Math.min(100, 100 - ((clientY - rect.top) / rect.height) * 100));

		const min = this._slider.min() ?? 0;
		const max = this._slider.max() ?? 100;
		const step = this._slider.step() ?? 1;

		let newValue = min + (percentage / 100) * (max - min);
		newValue = Math.round(newValue / step) * step;
		newValue = Math.max(min, Math.min(max, newValue));

		this._slider.setValue(newValue);
	}
}
