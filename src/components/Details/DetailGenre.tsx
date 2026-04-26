import { StyleSheet, Text, View } from "react-native";
import type { Category } from "../../types";
import { CategoriesArea } from "../Categories/CategoriesArea";

type DetailGenreProps = {
	categories: Category[];
};

export const DetailGenre = ({ categories }: DetailGenreProps) => {
	return (
		<View style={styles.titleContainer}>
			<Text style={styles.title}>Genres</Text>
			<CategoriesArea categories={categories} />
		</View>
	);
};

const styles = StyleSheet.create({
	titleContainer: {
		gap: 7,
	},
	title: {
		fontSize: 18,
		color: "white",
		fontWeight: "bold",
	},
});
