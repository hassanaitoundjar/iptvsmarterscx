declare module 'astro:content' {
	interface Render {
		'.mdx': Promise<{
			Content: import('astro').MarkdownInstance<{}>['Content'];
			headings: import('astro').MarkdownHeading[];
			remarkPluginFrontmatter: Record<string, any>;
		}>;
	}
}

declare module 'astro:content' {
	interface RenderResult {
		Content: import('astro/runtime/server/index.js').AstroComponentFactory;
		headings: import('astro').MarkdownHeading[];
		remarkPluginFrontmatter: Record<string, any>;
	}
	interface Render {
		'.md': Promise<RenderResult>;
	}

	export interface RenderedContent {
		html: string;
		metadata?: {
			imagePaths: Array<string>;
			[key: string]: unknown;
		};
	}
}

declare module 'astro:content' {
	type Flatten<T> = T extends { [K: string]: infer U } ? U : never;

	export type CollectionKey = keyof AnyEntryMap;
	export type CollectionEntry<C extends CollectionKey> = Flatten<AnyEntryMap[C]>;

	export type ContentCollectionKey = keyof ContentEntryMap;
	export type DataCollectionKey = keyof DataEntryMap;

	type AllValuesOf<T> = T extends any ? T[keyof T] : never;
	type ValidContentEntrySlug<C extends keyof ContentEntryMap> = AllValuesOf<
		ContentEntryMap[C]
	>['slug'];

	/** @deprecated Use `getEntry` instead. */
	export function getEntryBySlug<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		// Note that this has to accept a regular string too, for SSR
		entrySlug: E,
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;

	/** @deprecated Use `getEntry` instead. */
	export function getDataEntryById<C extends keyof DataEntryMap, E extends keyof DataEntryMap[C]>(
		collection: C,
		entryId: E,
	): Promise<CollectionEntry<C>>;

	export function getCollection<C extends keyof AnyEntryMap, E extends CollectionEntry<C>>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => entry is E,
	): Promise<E[]>;
	export function getCollection<C extends keyof AnyEntryMap>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => unknown,
	): Promise<CollectionEntry<C>[]>;

	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(entry: {
		collection: C;
		slug: E;
	}): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(entry: {
		collection: C;
		id: E;
	}): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		slug: E,
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(
		collection: C,
		id: E,
	): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;

	/** Resolve an array of entry references from the same collection */
	export function getEntries<C extends keyof ContentEntryMap>(
		entries: {
			collection: C;
			slug: ValidContentEntrySlug<C>;
		}[],
	): Promise<CollectionEntry<C>[]>;
	export function getEntries<C extends keyof DataEntryMap>(
		entries: {
			collection: C;
			id: keyof DataEntryMap[C];
		}[],
	): Promise<CollectionEntry<C>[]>;

	export function render<C extends keyof AnyEntryMap>(
		entry: AnyEntryMap[C][string],
	): Promise<RenderResult>;

	export function reference<C extends keyof AnyEntryMap>(
		collection: C,
	): import('astro/zod').ZodEffects<
		import('astro/zod').ZodString,
		C extends keyof ContentEntryMap
			? {
					collection: C;
					slug: ValidContentEntrySlug<C>;
				}
			: {
					collection: C;
					id: keyof DataEntryMap[C];
				}
	>;
	// Allow generic `string` to avoid excessive type errors in the config
	// if `dev` is not running to update as you edit.
	// Invalid collection names will be caught at build time.
	export function reference<C extends string>(
		collection: C,
	): import('astro/zod').ZodEffects<import('astro/zod').ZodString, never>;

	type ReturnTypeOrOriginal<T> = T extends (...args: any[]) => infer R ? R : T;
	type InferEntrySchema<C extends keyof AnyEntryMap> = import('astro/zod').infer<
		ReturnTypeOrOriginal<Required<ContentConfig['collections'][C]>['schema']>
	>;

	type ContentEntryMap = {
		"blog": {
"adult-iptv-viewers-guide-2024.md": {
	id: "adult-iptv-viewers-guide-2024.md";
  slug: "adult-iptv-viewers-guide-2024";
  body: string;
  collection: "blog";
  data: any
} & { render(): Render[".md"] };
"best-iptv-smarters-pro-subscription-plans.md": {
	id: "best-iptv-smarters-pro-subscription-plans.md";
  slug: "best-iptv-smarters-pro-subscription-plans";
  body: string;
  collection: "blog";
  data: any
} & { render(): Render[".md"] };
"iptv-guide.md": {
	id: "iptv-guide.md";
  slug: "iptv-guide";
  body: string;
  collection: "blog";
  data: any
} & { render(): Render[".md"] };
"iptv-smarters-installation-guide.md": {
	id: "iptv-smarters-installation-guide.md";
  slug: "iptv-smarters-installation-guide";
  body: string;
  collection: "blog";
  data: any
} & { render(): Render[".md"] };
"iptv-smarters-pro-new-features-2024.md": {
	id: "iptv-smarters-pro-new-features-2024.md";
  slug: "iptv-smarters-pro-new-features-2024";
  body: string;
  collection: "blog";
  data: any
} & { render(): Render[".md"] };
"iptv-smarters-pro-troubleshooting.md": {
	id: "iptv-smarters-pro-troubleshooting.md";
  slug: "iptv-smarters-pro-troubleshooting";
  body: string;
  collection: "blog";
  data: any
} & { render(): Render[".md"] };
"iptv-vs-cable-tv-cost-comparison-2025.md": {
	id: "iptv-vs-cable-tv-cost-comparison-2025.md";
  slug: "iptv-vs-cable-tv-cost-comparison-2025";
  body: string;
  collection: "blog";
  data: any
} & { render(): Render[".md"] };
"legal-aspects-of-iptv-streaming.md": {
	id: "legal-aspects-of-iptv-streaming.md";
  slug: "legal-aspects-of-iptv-streaming";
  body: string;
  collection: "blog";
  data: any
} & { render(): Render[".md"] };
"watch-sports-iptv-smarters-pro.md": {
	id: "watch-sports-iptv-smarters-pro.md";
  slug: "watch-sports-iptv-smarters-pro";
  body: string;
  collection: "blog";
  data: any
} & { render(): Render[".md"] };
};
"post": {
"add-iptv-playlist-smarters-pro-2025.md": {
	id: "add-iptv-playlist-smarters-pro-2025.md";
  slug: "add-iptv-playlist-smarters-pro-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"adult-content-iptv-usa-2025.md": {
	id: "adult-content-iptv-usa-2025.md";
  slug: "adult-content-iptv-usa-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"best-iptv-smarters-pro-subscription-comparison-2025.md": {
	id: "best-iptv-smarters-pro-subscription-comparison-2025.md";
  slug: "best-iptv-smarters-pro-subscription-comparison-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"best-iptv-smarters-pro-subscriptions-2025.md": {
	id: "best-iptv-smarters-pro-subscriptions-2025.md";
  slug: "best-iptv-smarters-pro-subscriptions-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"best-sports-iptv-usa-2025.md": {
	id: "best-sports-iptv-usa-2025.md";
  slug: "best-sports-iptv-usa-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"complete-iptv-smarters-pro-setup-guide-2025.md": {
	id: "complete-iptv-smarters-pro-setup-guide-2025.md";
  slug: "complete-iptv-smarters-pro-setup-guide-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"complete-iptv-troubleshooting-guide-2025.md": {
	id: "complete-iptv-troubleshooting-guide-2025.md";
  slug: "complete-iptv-troubleshooting-guide-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"cord-cutting-guide-usa-2025.md": {
	id: "cord-cutting-guide-usa-2025.md";
  slug: "cord-cutting-guide-usa-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"fix-iptv-smarters-pro-buffering-2025.md": {
	id: "fix-iptv-smarters-pro-buffering-2025.md";
  slug: "fix-iptv-smarters-pro-buffering-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"how-to-download-install-iptv-smarters-pro-2025.md": {
	id: "how-to-download-install-iptv-smarters-pro-2025.md";
  slug: "how-to-download-install-iptv-smarters-pro-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"iptv-industry-trends-innovations-2025.md": {
	id: "iptv-industry-trends-innovations-2025.md";
  slug: "iptv-industry-trends-innovations-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"iptv-smarters-pro-advanced-settings-2025.md": {
	id: "iptv-smarters-pro-advanced-settings-2025.md";
  slug: "iptv-smarters-pro-advanced-settings-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"iptv-smarters-pro-desktop-guide-2025.md": {
	id: "iptv-smarters-pro-desktop-guide-2025.md";
  slug: "iptv-smarters-pro-desktop-guide-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"iptv-smarters-pro-firestick-guide-2025.md": {
	id: "iptv-smarters-pro-firestick-guide-2025.md";
  slug: "iptv-smarters-pro-firestick-guide-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"iptv-smarters-pro-mobile-guide-2025.md": {
	id: "iptv-smarters-pro-mobile-guide-2025.md";
  slug: "iptv-smarters-pro-mobile-guide-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"iptv-smarters-pro-multiscreen-guide-2025.md": {
	id: "iptv-smarters-pro-multiscreen-guide-2025.md";
  slug: "iptv-smarters-pro-multiscreen-guide-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"iptv-smarters-pro-not-loading-fixes-2025.md": {
	id: "iptv-smarters-pro-not-loading-fixes-2025.md";
  slug: "iptv-smarters-pro-not-loading-fixes-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"iptv-smarters-pro-parental-control-2025.md": {
	id: "iptv-smarters-pro-parental-control-2025.md";
  slug: "iptv-smarters-pro-parental-control-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"iptv-smarters-pro-premium-features-2025.md": {
	id: "iptv-smarters-pro-premium-features-2025.md";
  slug: "iptv-smarters-pro-premium-features-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"iptv-smarters-pro-recording-guide-2025.md": {
	id: "iptv-smarters-pro-recording-guide-2025.md";
  slug: "iptv-smarters-pro-recording-guide-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"iptv-smarters-pro-safety-guide-2025.md": {
	id: "iptv-smarters-pro-safety-guide-2025.md";
  slug: "iptv-smarters-pro-safety-guide-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"iptv-smarters-pro-smart-tv-guide-2025.md": {
	id: "iptv-smarters-pro-smart-tv-guide-2025.md";
  slug: "iptv-smarters-pro-smart-tv-guide-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"iptv-smarters-pro-sports-guide-2025.md": {
	id: "iptv-smarters-pro-sports-guide-2025.md";
  slug: "iptv-smarters-pro-sports-guide-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"iptv-smarters-pro-vpn-guide-2025.md": {
	id: "iptv-smarters-pro-vpn-guide-2025.md";
  slug: "iptv-smarters-pro-vpn-guide-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"iptv-smarters-pro-vs-competitors-2025.md": {
	id: "iptv-smarters-pro-vs-competitors-2025.md";
  slug: "iptv-smarters-pro-vs-competitors-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"iptv-usa-guide-2025.md": {
	id: "iptv-usa-guide-2025.md";
  slug: "iptv-usa-guide-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"local-channels-iptv-usa-2025.md": {
	id: "local-channels-iptv-usa-2025.md";
  slug: "local-channels-iptv-usa-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"premium-movie-channels-iptv-usa-2025.md": {
	id: "premium-movie-channels-iptv-usa-2025.md";
  slug: "premium-movie-channels-iptv-usa-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"speed-up-iptv-smarters-pro-2025.md": {
	id: "speed-up-iptv-smarters-pro-2025.md";
  slug: "speed-up-iptv-smarters-pro-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"stream-live-tv-iptv-smarters-pro-2025.md": {
	id: "stream-live-tv-iptv-smarters-pro-2025.md";
  slug: "stream-live-tv-iptv-smarters-pro-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"top-10-iptv-smarters-pro-features-2025.md": {
	id: "top-10-iptv-smarters-pro-features-2025.md";
  slug: "top-10-iptv-smarters-pro-features-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"ultimate-iptv-service-comparison-guide-2025.md": {
	id: "ultimate-iptv-service-comparison-guide-2025.md";
  slug: "ultimate-iptv-service-comparison-guide-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"ultimate-iptv-technology-guide-2025.md": {
	id: "ultimate-iptv-technology-guide-2025.md";
  slug: "ultimate-iptv-technology-guide-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
"update-iptv-smarters-pro-guide-2025.md": {
	id: "update-iptv-smarters-pro-guide-2025.md";
  slug: "update-iptv-smarters-pro-guide-2025";
  body: string;
  collection: "post";
  data: InferEntrySchema<"post">
} & { render(): Render[".md"] };
};

	};

	type DataEntryMap = {
		
	};

	type AnyEntryMap = ContentEntryMap & DataEntryMap;

	export type ContentConfig = typeof import("../../src/content/config.js");
}
