import { FlatList, StyleSheet, Text, View } from "react-native";
import type { Platforms } from "../../types";
import { Item } from "./Item";

type DetailPlatformsProps = {
	platforms: Platforms[];
};

export const DetailPlatforms = ({ platforms }: DetailPlatformsProps) => {
	return (
		<View style={styles.titleContainer}>
			<Text style={styles.title}>Platforms</Text>
			<FlatList
				style={{ maxHeight: 40 }}
				data={platforms}
				keyExtractor={(item) => item.platform.id.toString()}
				horizontal
				showsHorizontalScrollIndicator={false}
				renderItem={({ item }) => <Item name={item.platform.name} />}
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
