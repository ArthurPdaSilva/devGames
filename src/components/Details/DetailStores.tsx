import { FlatList, StyleSheet, Text, View } from "react-native";
import type { Stores } from "../../types";
import { Item } from "./Item";

type DetailStoresProps = {
	stores: Stores[];
};

export const DetailStores = ({ stores }: DetailStoresProps) => {
	return (
		<View style={styles.titleContainer}>
			<Text style={styles.title}>Stores</Text>
			<FlatList
				style={{ maxHeight: 40 }}
				data={stores}
				keyExtractor={(item) => item.store.id.toString()}
				horizontal
				showsHorizontalScrollIndicator={false}
				renderItem={({ item }) => <Item name={item.store.name} />}
			/>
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
