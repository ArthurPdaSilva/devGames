import { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CategoriesArea } from "../components/Categories/CategoriesArea";
import { Header } from "../components/Home/Header";
import { SearchInput } from "../components/Home/SearchInput";
import { TrendingArea } from "../components/Home/TrendingArea";
import { api, apiKey } from "../services/api";
import type { Category } from "../types";
import { COLORS } from "../types/colors";

export const Home = () => {
	const [categories, setCategories] = useState<Category[]>([
		{ id: 0, name: "All Games" },
	]);

	useEffect(() => {
		const fetchCategories = async () => {
			try {
				const reponse = await api.get(`genres?key=${apiKey}`);
				setCategories([{ id: 0, name: "All Games" }, ...reponse.data.results]);
			} catch (error) {
				console.log(error);
			}
		};

		fetchCategories();
	}, []);

	return (
		<SafeAreaView style={styles.container}>
			<Header />
			<SearchInput />
			<CategoriesArea categories={categories} />
			<TrendingArea />
		</SafeAreaView>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		gap: 20,
		padding: 10,
		backgroundColor: COLORS.BLACK,
	},
});
