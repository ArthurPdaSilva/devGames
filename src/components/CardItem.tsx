import { Feather, MaterialIcons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {
	ImageBackground,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import type { RootStackParamList } from "../routes";
import { useFavoritesStore } from "../stores/FavoritesStore";
import type { GameItem } from "../types";
import { COLORS } from "../types/colors";

export const CardItem = ({ game }: { game: GameItem }) => {
	const { removeGame } = useFavoritesStore((state) => state);
	const navigation =
		useNavigation<NativeStackNavigationProp<RootStackParamList>>();
	const route = useRoute();

	const handleRemove = () => {
		removeGame(game.id);
		alert("Jogo removido dos favoritos!");
	};

	return (
		<TouchableOpacity
			onPress={() => navigation.navigate("Detail", { gameSlug: game.slug })}
		>
			<ImageBackground
				source={{ uri: game.background_image }}
				style={styles.background}
				resizeMode="cover"
			>
				{route.name === "Favorites" && (
					<TouchableOpacity style={styles.deleteButton} onPress={handleRemove}>
						<Feather name="trash" size={24} color={COLORS.WHITE} />
					</TouchableOpacity>
				)}
				<View style={styles.container}>
					<Text style={styles.title}>{game.name}</Text>
					<View style={styles.ratingContainer}>
						<MaterialIcons name="star" size={16} color={COLORS.YELLOW} />
						<Text style={styles.rating}>{game.rating.toFixed(1)}/5</Text>
					</View>
				</View>
			</ImageBackground>
		</TouchableOpacity>
	);
};

const styles = StyleSheet.create({
	background: {
		width: "100%",
		height: 150,
		marginBottom: 14,
	},
	deleteButton: {
		backgroundColor: COLORS.RED,
		alignSelf: "flex-end",
		margin: 10,
		height: 46,
		width: 46,
		borderRadius: 46 / 2,
		alignItems: "center",
		justifyContent: "center",
	},
	container: {
		position: "absolute",
		bottom: 10,
		left: 10,
		gap: 8,
	},
	title: {
		fontSize: 16,
		color: "white",
		fontWeight: "bold",
	},
	ratingContainer: {
		flexDirection: "row",
		alignItems: "center",
	},
	rating: {
		fontSize: 16,
		color: COLORS.WHITE,
		marginLeft: 4,
	},
});
