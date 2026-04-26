import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { api, apiKey } from "../../services/api";
import type { GameItem } from "../../types";
import { COLORS } from "../../types/colors";
import { CardItem } from "../CardItem";

export const TrendingArea = () => {
	const [trendingGames, setTrendingGames] = useState<GameItem[]>([]);

	useEffect(() => {
		const fetchTrendingGames = async () => {
			try {
				const response = await api(`games?page_size=5&key=${apiKey}`);
				setTrendingGames(response.data.results);
			} catch (error) {
				console.error("Error fetching trending games:", error);
			}
		};

		fetchTrendingGames();
	}, []);

	return (
		<View style={styles.container}>
			<Text style={styles.title}>TrendingArea</Text>
			<FlatList
				data={trendingGames}
				keyExtractor={(item) => item.id.toString()}
				renderItem={({ item }) => <CardItem game={item} />}
			/>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		gap: 14,
	},
	title: {
		color: COLORS.WHITE,
		fontSize: 18,
		fontWeight: "bold",
	},
});
