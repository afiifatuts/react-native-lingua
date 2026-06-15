import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 bg-white px-6 py-8 justify-center">
      <View className="items-center">
        <Text className="typo__h1">Duolingo Clone</Text>
        <Text className="typo__body-lg text-[#6b7280] mt-2">
          Welcome to the Lingua demo.
        </Text>
      </View>

      <View className="mt-10">
        <Link
          href="/onboarding"
          className="rounded-[28px] bg-lingua-purple px-6 py-4 items-center"
        >
          <Text className="text-base font-semibold text-white">
            Open Onboarding
          </Text>
        </Link>
      </View>
    </View>
  );
}
