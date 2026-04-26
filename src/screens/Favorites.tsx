import { FlatList, StyleSheet, View } from "react-native";
import { BackHeader } from "../components/BackHeader";
import { CardItem } from "../components/CardItem";
import { NoResults } from "../components/NoResults";
import { useFavoritesStore } from "../stores/FavoritesStore";
import { COLORS } from "../types/colors";

export const Favorites = () => {
	const { games } = useFavoritesStore((state) => state);

	return (
		<View style={styles.container}>
			<BackHeader title="My Favorites" />
			{games.length === 0 ? (
				<NoResults />
			) : (
				<FlatList
					data={games}
					keyExtractor={(item) => item.id.toString()}
					renderItem={({ item }) => <CardItem game={item} />}
				/>
			)}
		</View>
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
