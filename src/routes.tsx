import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Categories, Detail, Favorites, Home, Search } from "./screens";

export type RootStackParamList = {
	Home: undefined;
	Search: {
		searchTerm: string;
	};
	Categories: {
		categoryId: number;
		category: string;
	};
	Detail: {
		gameSlug: string;
	};
	Favorites: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const Routes = () => {
	return (
		<Stack.Navigator
			initialRouteName="Home"
			screenOptions={{ headerShown: false }}
		>
			<Stack.Screen name="Home" component={Home} />
			<Stack.Screen name="Search" component={Search} />
			<Stack.Screen name="Categories" component={Categories} />
			<Stack.Screen name="Detail" component={Detail} />
			<Stack.Screen name="Favorites" component={Favorites} />
		</Stack.Navigator>
	);
};
