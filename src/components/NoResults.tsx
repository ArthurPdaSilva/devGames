import { StyleSheet, Text } from "react-native";
import { COLORS } from "../types/colors";

export const NoResults = () => {
	return (
		<Text style={styles.noResultsText} numberOfLines={1}>
			No results found...
		</Text>
	);
};

const styles = StyleSheet.create({
	noResultsText: {
		color: COLORS.WHITE,
		fontSize: 18,
		textAlign: "center",
		marginTop: 20,
	},
});
