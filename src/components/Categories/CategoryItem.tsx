import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import type { RootStackParamList } from "../../routes";
import type { Category } from "../../types";
import { COLORS } from "../../types/colors";

export const CategoryItem = ({ name, id }: Category) => {
	const navigation =
		useNavigation<NativeStackNavigationProp<RootStackParamList>>();

	return (
		<TouchableOpacity
			style={styles.container}
			onPress={() =>
				navigation.navigate("Categories", { categoryId: id, category: name })
			}
		>
			<Text style={styles.text}>{name}</Text>
		</TouchableOpacity>
	);
};

const styles = StyleSheet.create({
	container: {
		backgroundColor: COLORS.LIGHT_GRAY,
		marginRight: 14,
		width: 85,
		height: 34,
		borderRadius: 8,
		justifyContent: "center",
		alignItems: "center",
	},
	text: {
		fontSize: 14,
		color: COLORS.WHITE,
	},
});
