import { MaterialIcons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../../types/colors";

type DetailHeaderProps = {
	name: string;
	rating: number;
};

export const DetailHeader = ({ name, rating }: DetailHeaderProps) => {
	return (
		<View style={styles.titleContainer}>
			<View style={styles.ratingContainer}>
				<MaterialIcons name="star" size={14} color={COLORS.YELLOW} />
				<Text style={styles.rating}>{rating.toFixed(1)}/5</Text>
			</View>
			<Text style={styles.title}>{name}</Text>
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
	ratingContainer: {
		flexDirection: "row",
		alignItems: "center",
	},
	rating: {
		fontSize: 14,
		color: COLORS.WHITE,
		marginLeft: 4,
	},
});
