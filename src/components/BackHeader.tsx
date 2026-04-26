import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { COLORS } from "../types/colors";

type BackHeaderProps = {
	title: string;
	customBackAction?: () => void;
};

export const BackHeader = ({ title, customBackAction }: BackHeaderProps) => {
	const navigation = useNavigation();

	const handleBack = () => {
		if (customBackAction) {
			customBackAction();
			return;
		}
		navigation.goBack();
	};

	return (
		<View style={styles.titleContainer}>
			<TouchableOpacity onPress={handleBack}>
				<Feather name="arrow-left" size={46} color={COLORS.WHITE} />
			</TouchableOpacity>
			<Text style={styles.title}>{title}</Text>
		</View>
	);
};

const styles = StyleSheet.create({
	titleContainer: {
		gap: 12,
		flexDirection: "row",
		alignItems: "center",
	},
	title: {
		fontSize: 28,
		fontWeight: "bold",
		color: COLORS.WHITE,
	},
});
