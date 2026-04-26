import { Feather } from "@expo/vector-icons";
import {
	type RouteProp,
	useNavigation,
	useRoute,
} from "@react-navigation/native";
import { useEffect, useState } from "react";
import {
	ActivityIndicator,
	Alert,
	FlatList,
	Image,
	Linking,
	ScrollView,
	StyleSheet,
	TouchableOpacity,
	View,
} from "react-native";
import { DetailDescription } from "../components/Details/DetailDescription";
import { DetailGenre } from "../components/Details/DetailGenre";
import { DetailHeader } from "../components/Details/DetailHeader";
import { DetailPlatforms } from "../components/Details/DetailPlatforms";
import { DetailStores } from "../components/Details/DetailStores";
import type { RootStackParamList } from "../routes";
import { api, apiKey } from "../services/api";
import { useFavoritesStore } from "../stores/FavoritesStore";
import type { GameDetail } from "../types";
import { COLORS } from "../types/colors";

export const Detail = () => {
	const { addGame, hasGame, removeGame } = useFavoritesStore((state) => state);
	const navigation = useNavigation();
	const route = useRoute<RouteProp<RootStackParamList, "Detail">>();
	const { gameSlug } = route.params;

	const [gameDetail, setGameDetail] = useState<GameDetail | null>(null);

	useEffect(() => {
		const fetchingDetail = async () => {
			try {
				const response = await api(`games/${gameSlug}?key=${apiKey}`);
				setGameDetail(response.data);
			} catch (error) {
				console.error("Error fetching trending games:", error);
			}
		};

		fetchingDetail();
	}, [gameSlug]);

	const handleLink = async () => {
		if (!gameDetail) return;
		const url = gameDetail.website;

		const supported = await Linking.canOpenURL(url);

		if (!supported) {
			Alert.alert(`Não foi possível abrir o link: ${url}`);
			return;
		}

		await Linking.openURL(url);
	};

	const handleToggleFavorite = () => {
		if (!gameDetail) return;
		if (hasGame(gameDetail.id)) {
			removeGame(gameDetail.id);
			alert("Jogo removido dos favoritos!");
			return;
		}

		addGame({
			id: gameDetail.id,
			name: gameDetail.name,
			background_image: gameDetail.background_image,
			rating: gameDetail.rating,
			slug: gameDetail.slug,
		});
		alert("Jogo adicionado aos favoritos!");
	};

	if (!gameDetail) {
		return (
			<View
				style={{
					flex: 1,
					justifyContent: "center",
					alignItems: "center",
					backgroundColor: COLORS.BLACK,
				}}
			>
				<ActivityIndicator size="large" color={COLORS.WHITE} />
			</View>
		);
	}

	return (
		<ScrollView
			style={styles.container}
			contentContainerStyle={styles.contentContainer}
		>
			<View style={styles.buttonsContainer}>
				<TouchableOpacity
					style={styles.button}
					onPress={() => navigation.goBack()}
				>
					<Feather name="arrow-left" size={25} color={COLORS.WHITE} />
				</TouchableOpacity>
				<TouchableOpacity style={styles.button} onPress={handleToggleFavorite}>
					<Feather name="bookmark" size={25} color={COLORS.WHITE} />
				</TouchableOpacity>
			</View>
			<FlatList
				style={{ maxHeight: 280 }}
				horizontal={true}
				data={[
					gameDetail.background_image,
					gameDetail.background_image_additional,
				]}
				keyExtractor={(index) => index.toString()}
				renderItem={({ item }) => (
					<Image
						source={{ uri: item }}
						resizeMode="cover"
						style={styles.image}
					/>
				)}
			/>
			<TouchableOpacity style={styles.linkButton} onPress={handleLink}>
				<Feather name="link" size={30} color={COLORS.WHITE} />
			</TouchableOpacity>
			<View style={styles.content}>
				<DetailHeader name={gameDetail.name} rating={gameDetail.rating} />
				<DetailGenre categories={gameDetail.genres} />
				<DetailDescription description={gameDetail.description_raw} />
				<DetailPlatforms platforms={gameDetail.platforms} />
				<DetailStores stores={gameDetail.stores} />
			</View>
		</ScrollView>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: COLORS.BLACK,
		height: "100%",
	},
	contentContainer: {
		gap: 20,
		paddingBottom: 20,
	},
	image: {
		width: 290,
		height: 280,
	},
	buttonsContainer: {
		position: "absolute",
		top: 25,
		left: 10,
		right: 10,
		zIndex: 1,
		flexDirection: "row",
		justifyContent: "space-between",
		paddingHorizontal: 10,
	},
	linkButton: {
		position: "absolute",
		top: 250,
		backgroundColor: COLORS.RED,
		right: 20,
		zIndex: 1,
		height: 55,
		width: 55,
		borderRadius: 55 / 2,
		alignItems: "center",
		justifyContent: "center",
	},
	button: {
		height: 37,
		width: 37,
		borderRadius: 37 / 2,
		alignItems: "center",
		justifyContent: "center",
		backgroundColor: COLORS.BLACK,
	},
	content: {
		flex: 1,
		paddingHorizontal: 10,
		gap: 24,
	},
});
