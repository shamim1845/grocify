import { Platform, StyleSheet } from "react-native";

import { HelloWave } from "@/components/hello-wave";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { blurhash } from "@/constants/image";
import { useUser } from "@clerk/expo";
import { Image } from "expo-image";
import { Link } from "expo-router";

export default function HomeScreen() {
  const { user } = useUser();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#ddd", dark: "#333" }}
      headerImage={
        <Image
          style={styles.reactLogo}
          source="https://picsum.photos/seed/690/3000/2000"
          placeholder={{ blurhash }}
          contentFit="cover"
          transition={500}
        />
      }
    >
      <ThemedView>
        <Image
          style={styles.image}
          source="https://picsum.photos/seed/692/3000/2000"
          placeholder={{ blurhash }}
          contentFit="cover"
          transition={1000}
        />
      </ThemedView>

      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome {user?.firstName}</ThemedText>
        <HelloWave />
      </ThemedView>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="default">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Illum
          impedit, pariatur, sit cumque sequi porro non similique est repellat
          agni iure numquam asperiores! Fugiat cumque dicta, possimus veniam
          animi nemo minus repellat beatae, nobis esse quo, tempore qui! Ab qui,
          culpa tenetur impedit natus deserunt libero cum consequuntur sed eos
          consectetur cumque, voluptas quae repellendus, animi quaerat. Sed,
          officia beatae?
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
        <Link href="/(tabs)/modal">
          <ThemedText type="subtitle">Step 2: Explore (Modal)</ThemedText>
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
  image: {
    flex: 1,
    width: "100%",
    minHeight: 200,
    backgroundColor: "#0553",
    borderRadius: 16,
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
    width: "100%",
    position: "absolute",
    bottom: 0,
    left: 0,
  },
});
