import { Modal, ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { COLORS } from "../../types/colors";
import { BackHeader } from "../BackHeader";

type DescriptionModalProps = {
	description: string;
	openModal: boolean;
	setOpenModal: (open: boolean) => void;
};

export const DescriptionModal = ({
	description,
	openModal,
	setOpenModal,
}: DescriptionModalProps) => {
	return (
		<Modal
			statusBarTranslucent={true}
			animationType="slide"
			transparent={false}
			visible={openModal}
			onRequestClose={() => setOpenModal(false)}
		>
			<SafeAreaView style={styles.container}>
				<BackHeader
					title="Description"
					customBackAction={() => setOpenModal(false)}
				/>
				<ScrollView>
					<Text style={{ color: "white", fontSize: 16, padding: 20 }}>
						{description}
					</Text>
				</ScrollView>
			</SafeAreaView>
		</Modal>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		gap: 20,
		backgroundColor: COLORS.DARK_BLUE,
	},
});
