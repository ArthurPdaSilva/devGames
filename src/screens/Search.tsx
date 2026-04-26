import { type RouteProp, useRoute } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BackHeader } from "../components/BackHeader";
import { CardItem } from "../components/CardItem";
import { NoResults } from "../components/NoResults";
import type { RootStackParamList } from "../routes";
import { api, apiKey } from "../services/api";
import type { GameItem } from "../types";
import { COLORS } from "../types/colors";

export const Search = () => {
	const route = useRoute<RouteProp<RootStackParamList, "Search">>();
	const { searchTerm } = route.params;
	const [searchResults, setSearchResults] = useState<GameItem[]>([]);

	useEffect(() => {
		const fetchSearchResults = async () => {
			if (!searchTerm) return;
			try {
				const response = await api.get(
					`games?page_size=5&key=${apiKey}&search=${searchTerm}`,
				);
				setSearchResults(response.data.results);
			} catch (error) {
				console.log(error);
			}
		};

		fetchSearchResults();
	}, [searchTerm]);

	return (
		<SafeAreaView style={styles.container}>
			<BackHeader title="Search" />
			{searchResults.length === 0 ? (
				<NoResults />
			) : (
				<FlatList
					data={searchResults}
					keyExtractor={(item) => item.id.toString()}
					renderItem={({ item }) => <CardItem game={item} />}
				/>
			)}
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
