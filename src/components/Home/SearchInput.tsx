import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
import type { RootStackParamList } from "../../routes";
import { COLORS } from "../../types/colors";

export const SearchInput = () => {
	const [search, setSearch] = useState<string>("");
	const navigation =
		useNavigation<NativeStackNavigationProp<RootStackParamList>>();

	const handleSearch = () => {
		if (search.trim() === "") return;
		const formattedSearch = search.trim().toLowerCase();
		setSearch("");
		navigation.navigate("Search", { searchTerm: formattedSearch });
	};

	return (
		<View style={styles.inputContainer}>
			<TextInput
				placeholder="Looking for a game?"
				style={styles.input}
				value={search}
				onChangeText={setSearch}
				autoCapitalize="none"
				autoCorrect={false}
				placeholderTextColor={COLORS.WHITE}
			/>
			<TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
				<Feather name="search" size={31} color={COLORS.RED} />
			</TouchableOpacity>
		</View>
	);
};

const styles = StyleSheet.create({
	inputContainer: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
	},
	input: {
		flex: 1,
		height: 55,
		padding: 15,
		fontSize: 17,
		color: COLORS.WHITE,
		borderRadius: 20,
		backgroundColor: COLORS.DARK_GRAY,
	},

	searchButton: {
		marginHorizontal: 10,
	},
});
