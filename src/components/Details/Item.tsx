import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../../types/colors";

export const Item = ({ name }: { name: string }) => {
	return (
		<View style={styles.container}>
			<Text style={styles.text}>{name}</Text>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		backgroundColor: COLORS.DARK_BLUE,
		marginRight: 14,
		padding: 10,
		height: 40,
		borderRadius: 8,
		justifyContent: "center",
		alignItems: "center",
	},
	text: {
		fontSize: 14,
		color: COLORS.WHITE,
	},
});
