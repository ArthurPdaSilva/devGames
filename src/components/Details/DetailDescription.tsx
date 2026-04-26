import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { COLORS } from "../../types/colors";
import { DescriptionModal } from "./DescriptionModal";

type DetailDescriptionProps = {
	description: string;
};

export const DetailDescription = ({ description }: DetailDescriptionProps) => {
	const [openModal, setOpenModal] = useState(false);

	return (
		<View style={styles.titleContainer}>
			<Text style={styles.title}>Description</Text>
			<Text numberOfLines={5} style={{ color: COLORS.WHITE }}>
				{description}
			</Text>
			<TouchableOpacity
				style={styles.button}
				onPress={() => setOpenModal(true)}
			>
				<Text style={styles.buttonText}>Read full description</Text>
			</TouchableOpacity>
			<DescriptionModal
				description={description}
				openModal={openModal}
				setOpenModal={setOpenModal}
			/>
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
	button: {
		backgroundColor: COLORS.LIGHT_BLUE,
		alignItems: "center",
		justifyContent: "center",
		height: 30,
		borderRadius: 4,
	},
	buttonText: {
		color: COLORS.WHITE,
		fontSize: 14,
	},
});
