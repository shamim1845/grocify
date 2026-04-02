import { Platform, Pressable, StyleSheet, Text, View } from "react-native";

import { HelloWave } from "@/components/hello-wave";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Show, useClerk, useUser } from "@clerk/expo";
import { Image } from "expo-image";
import { Link } from "expo-router";

export default function HomeScreen() {
  const { user } = useUser();
  const { signOut } = useClerk();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <View className="flex-1 items-center justify-center bg-red-500">
        <Text className="text-xl font-bold text-blue-500">
          Welcome to Nativewind!
        </Text>
      </View>

      <View style={styles.container}>
        <Text style={styles.title}>Welcome!</Text>
        <Show when="signed-out">
          <Link href="/(auth)/sign-in">
            <Text>Sign in</Text>
          </Link>
          <Link href="/(auth)/sign-up">
            <Text>Sign up</Text>
          </Link>
        </Show>
        <Show when="signed-in">
          <Text>Hello {user?.emailAddresses[0].emailAddress}</Text>
          <Pressable style={styles.button} onPress={() => signOut()}>
            <Text style={styles.buttonText}>Sign out</Text>
          </Pressable>
        </Show>
      </View>

      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome!</ThemedText>
        <HelloWave />
      </ThemedView>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="default">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Illum
          impedit, pariatur, sit cumque sequi porro non similique est repellat
          fuga eius autem, repellendus optio. Minus corrupti repellendus aperiam
          veritatis assumenda earum laboriosam accusamus dolores exercitationem
          autem ex, deleniti ipsum ipsa, iste nisi, aliquam incidunt? Numquam
          debitis perferendis, deleniti, aliquam recusandae fugit voluptas
          laboriosam enim ad expedita laudantium natus commodi deserunt illum
          optio culpa dignissimos! Velit sunt adipisci rem ex asperiores
          laboriosam vel, nesciunt illo. Inventore numquam optio et, architecto
          unde delectus ipsa obcaecati perferendis voluptatem quisquam alias
          nihil ducimus quos hic beatae sapiente natus consequuntur minima
          ditate sunt optio, vel aliquid debitis alias, numquam cum. Quas,
          soluta saepe dicta, earum fugit deserunt excepturi re id, quisquam
          optio sapiente maiores aperiam quaerat facilis, modi amet beatae hic
          nulla consequuntur laudantium iure labore? Cumque, facilis sit ducimus
          est fuga soluta itaque labore quaerat quod magni iure numquam
          asperiores! Fugiat cumque dicta, possimus veniam animi nemo minus
          repellat beatae, nobis esse quo, tempore qui! Ab qui, culpa tenetur
          impedit natus deserunt libero cum consequuntur sed eos consectetur
          cumque, voluptas quae repellendus, animi quaerat. Sed, officia beatae?
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Step 1: Try it</ThemedText>
        <ThemedText>
          Edit{" "}
          <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText>{" "}
          to see changes. Press{" "}
          <ThemedText type="defaultSemiBold">
            {Platform.select({
              ios: "cmd + d",
              android: "cmd + m",
              web: "F12",
            })}
          </ThemedText>{" "}
          to open developer tools.
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <Link href="/modal">
          <Link.Trigger>
            <ThemedText type="subtitle">Step 2: Explore</ThemedText>
          </Link.Trigger>
          <Link.Preview />
          <Link.Menu>
            <Link.MenuAction
              title="Action"
              icon="cube"
              onPress={() => alert("Action pressed")}
            />
            <Link.MenuAction
              title="Share"
              icon="square.and.arrow.up"
              onPress={() => alert("Share pressed")}
            />
            <Link.Menu title="More" icon="ellipsis">
              <Link.MenuAction
                title="Delete"
                icon="trash"
                destructive
                onPress={() => alert("Delete pressed")}
              />
            </Link.Menu>
          </Link.Menu>
        </Link>

        <ThemedText>
          {`Tap the Explore tab to learn more about what's included in this starter app.`}
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Step 3: Get a fresh start</ThemedText>
        <ThemedText>
          {`When you're ready, run `}
          <ThemedText type="defaultSemiBold">
            npm run reset-project
          </ThemedText>{" "}
          to get a fresh <ThemedText type="defaultSemiBold">app</ThemedText>{" "}
          directory. This will move the current{" "}
          <ThemedText type="defaultSemiBold">app</ThemedText> to{" "}
          <ThemedText type="defaultSemiBold">app-example</ThemedText>.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#0a7ea4",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
