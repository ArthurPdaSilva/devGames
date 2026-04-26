export type Category = {
	id: number;
	name: string;
};

export type GameItem = {
	id: number;
	name: string;
	slug: string;
	rating: number;
	background_image: string;
};

type Store = {
	id: number;
	name: string;
};

export type Stores = {
	id: number;
	store: Store;
};

type Platform = {
	id: number;
	name: string;
};

export type Platforms = {
	platform: Platform;
	released_at: string;
};

export type GameDetail = {
	id: number;
	name: string;
	slug: string;
	description_raw: string;
	background_image: string;
	background_image_additional: string;
	rating: number;
	website: string;
	genres: Category[];
	stores: Stores[];
	platforms: Platforms[];
};
