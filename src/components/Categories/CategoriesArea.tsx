import { FlatList } from "react-native";
import type { Category } from "../../types";
import { CategoryItem } from "./CategoryItem";

type CategoriesAreaProps = {
	categories: Category[];
};

export const CategoriesArea = ({ categories }: CategoriesAreaProps) => {
	return (
		<FlatList
			style={{ maxHeight: 34 }}
			data={categories}
			keyExtractor={(item) => item.id.toString()}
			horizontal
			showsHorizontalScrollIndicator={false}
			renderItem={({ item }) => <CategoryItem {...item} />}
		/>
	);
};
