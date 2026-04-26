import { Text, View } from "react-native";

export const GameTitle = () => {
  return (
    <View
      style={{
        backgroundColor: "#fbf8ff",
        height: 110,
        borderBottomColor: "#b8c3ff",
        borderBottomWidth: 1,
        paddingTop: 60,
      }}
    >
      <Text
        style={{
          fontSize: 25,
          textTransform: "capitalize",
          textAlign: "center",
          fontWeight: "900",
          color: "#0040e0",
          fontFamily: "PlusJakartaSans_800ExtraBold",
        }}
      >
        guess master
      </Text>
    </View>
  );
};
