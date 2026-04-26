import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import type { RootStackParamList } from "../../routes";
import { COLORS } from "../../types/colors";

export const Header = () => {
	const navigation =
		useNavigation<NativeStackNavigationProp<RootStackParamList>>();

	return (
		<View style={styles.titleContainer}>
			<Text style={styles.title}>
				Dev<Text style={styles.lastWord}>Games</Text>
			</Text>
			<TouchableOpacity
				style={styles.favoritesButton}
				onPress={() => navigation.navigate("Favorites")}
			>
				<Feather name="bookmark" size={24} color={COLORS.WHITE} />
			</TouchableOpacity>
		</View>
	);
};

const styles = StyleSheet.create({
	titleContainer: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
	},
	favoritesButton: {
		height: 37,
		width: 37,
		borderRadius: 37 / 2,
		alignItems: "center",
		justifyContent: "center",
		backgroundColor: COLORS.DARK_GRAY,
	},
	title: {
		fontSize: 30,
		fontWeight: "bold",
		color: COLORS.WHITE,
	},
	lastWord: {
		color: COLORS.RED,
	},
});
