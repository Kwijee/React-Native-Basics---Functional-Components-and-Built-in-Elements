import { Text, View, Button, Image, Modal, Alert, Pressable, ScrollView } from "react-native";
import SearchBar from "../components/searchbar";
import { useRouter } from "expo-router";
import { useState } from "react";

const Home = () => {
  const router = useRouter();

  type ItemProps = { title: string };

  const Item = ({ title }: ItemProps) => (
    <View>
      <Text>{title}</Text>
    </View>
  );
  const [modalVisible, setModalVisible] = useState(false);

  return (
		
			<ScrollView>
				<Modal
					animationType="slide"
					transparent={true}
					visible={modalVisible}
					onRequestClose={() => {
						Alert.alert('Modal has been closed.');
						setModalVisible(!modalVisible);
					}}
				> 
					<View
						style={{
							flex: 1,
							justifyContent: "center",
							alignItems: "center",
							backgroundColor: "rgba(71, 69, 69, 0.49)",
						}}
					>
						<View
							style={{
								backgroundColor: "white",
								padding: 20,
								borderRadius: 10,
								width: 250,
							}}
						>
							<Text>This is a Modal</Text>

							<Button title="Close Modal" onPress={() => {
								Alert.alert("Modal closed");
								setModalVisible(false);
							}}
							/>
						</View>
					</View>
				</Modal>
				<SearchBar />
				<Text>Home Screen</Text>
				<Button title="Go to Orders" onPress={() => router.push("/order")} />
				<Image style={{ width: 30, height: 30 }}
					source={ require('../assets/images/cat-image.jpg') }
				/>

				<Pressable

					onPress={() => setModalVisible(!modalVisible)}>
					<Text> Hide Modal</Text>
				</Pressable>
				<Pressable

					onPress={() => setModalVisible(true)}>
					<Text> Show Modal</Text>
				</Pressable>
			</ScrollView>
		
  );
};

export default Home;


