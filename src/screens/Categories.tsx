import { type RouteProp, useRoute } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BackHeader } from "../components/BackHeader";
import { CardItem } from "../components/CardItem";
import type { RootStackParamList } from "../routes";
import { api, apiKey } from "../services/api";
import type { GameItem } from "../types";
import { COLORS } from "../types/colors";

export const Categories = () => {
	const route = useRoute<RouteProp<RootStackParamList, "Categories">>();
	const { categoryId, category } = route.params;
	const [games, setGames] = useState<GameItem[]>([]);

	useEffect(() => {
		const fetchTrendingGames = async () => {
			try {
				if (categoryId === 0) {
					const response = await api(`games?page_size=5&key=${apiKey}`);
					setGames(response.data.results);
					return;
				}

				const response = await api(
					`games?page_size=5&key=${apiKey}&genres=${categoryId}`,
				);
				setGames(response.data.results);
			} catch (error) {
				console.error("Error fetching trending games:", error);
			}
		};

		fetchTrendingGames();
	}, [categoryId]);

	return (
		<SafeAreaView style={styles.container}>
			<BackHeader title={category} />
			<FlatList
				data={games}
				keyExtractor={(item) => item.id.toString()}
				renderItem={({ item }) => <CardItem game={item} />}
			/>
		</SafeAreaView>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 10,
		backgroundColor: COLORS.BLACK,
		gap: 20,
	},
});
