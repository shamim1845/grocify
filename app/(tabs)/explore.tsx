import { Image } from "expo-image";
import { Platform, StyleSheet } from "react-native";

import { ExternalLink } from "@/components/external-link";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Collapsible } from "@/components/ui/collapsible";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Fonts } from "@/constants/theme";

export default function TabTwoScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="chevron.left.forwardslash.chevron.right"
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{
            fontFamily: Fonts.rounded,
          }}
        >
          Explore
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="default">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Illum
          impedit, pariatur, sit cumque sequi porro non similique est repellat
          fuga eius autem, repellendus optio. Minus corrupti repellendus aperiam
          veritatis assumenda earum laboriosam accusamus dolores exercitationem
          vero perferendis hic odio quia aliquam consequatur nam voluptatibus
          quidem, corporis quo ratione. Quos repellat in sapiente nisi
          architecto quia voluptatum modi ullam ipsam nesciunt quam, rerum saepe
          facilis accusamus aspernatur, labore at odit nihil quas veniam
          laboriosam! Deserunt laborum dicta fugiat maiores provident
          exercitationem ducimus? Aperiam iusto quisquam quasi laudantium est
          ipsa inventore rem perferendis ducimus itaque beatae provident error
          laboriosam ex fugit voluptate porro, cum dignissimos molestias libero
          natus. Dolore, eum provident expedita nesciunt impedit minima hic
          ratione deserunt libero incidunt numquam reprehenderit aliquid
          repellat, iusto sunt obcaecati explicabo perspiciatis veritatis rem
          maxime enim? Modi tempore impedit in a cupiditate placeat ratione
          vitae, autem deleniti, officia harum repellendus accusantium
          inventore, quis unde quo distinctio numquam totam at nobis laboriosam?
          Consequatur quasi voluptatibus aperiam ad expedita sit vero architecto
          quaerat inventore, dolore recusandae voluptatem iure cupiditate sunt
          optio, vel aliquid debitis alias, numquam cum. Quas, soluta saepe
          dicta, earum fugit deserunt excepturi neque recusandae tempore
          reprerspiciatis consequuntur ut fugit esse ipsam, rerum voluptates
          ducimus quae ratione vel optio natus! Id neque voluptatum sunt dolorem
          at enim alias dolorum corrupti, iste ro cum consequuntur sed eos
          consectetur cumque, voluptas quae repellendus, animi quaerat. Sed,
          officia beatae?
        </ThemedText>
      </ThemedView>
      <ThemedText>
        This app includes example code to help you get started.
      </ThemedText>
      <Collapsible title="File-based routing">
        <ThemedText>
          This app has two screens:{" "}
          <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText>{" "}
          and{" "}
          <ThemedText type="defaultSemiBold">app/(tabs)/explore.tsx</ThemedText>
        </ThemedText>
        <ThemedText>
          The layout file in{" "}
          <ThemedText type="defaultSemiBold">app/(tabs)/_layout.tsx</ThemedText>{" "}
          sets up the tab navigator.
        </ThemedText>
        <ExternalLink href="https://docs.expo.dev/router/introduction">
          <ThemedText type="link">Learn more</ThemedText>
        </ExternalLink>
      </Collapsible>
      <Collapsible title="Android, iOS, and web support">
        <ThemedText>
          You can open this project on Android, iOS, and the web. To open the
          web version, press <ThemedText type="defaultSemiBold">w</ThemedText>{" "}
          in the terminal running this project.
        </ThemedText>
      </Collapsible>
      <Collapsible title="Images">
        <ThemedText>
          For static images, you can use the{" "}
          <ThemedText type="defaultSemiBold">@2x</ThemedText> and{" "}
          <ThemedText type="defaultSemiBold">@3x</ThemedText> suffixes to
          provide files for different screen densities
        </ThemedText>
        <Image
          source={require("@/assets/images/react-logo.png")}
          style={{ width: 100, height: 100, alignSelf: "center" }}
        />
        <ExternalLink href="https://reactnative.dev/docs/images">
          <ThemedText type="link">Learn more</ThemedText>
        </ExternalLink>
      </Collapsible>
      <Collapsible title="Light and dark mode components">
        <ThemedText>
          This template has light and dark mode support. The{" "}
          <ThemedText type="defaultSemiBold">useColorScheme()</ThemedText> hook
          lets you inspect what the user&apos;s current color scheme is, and so
          you can adjust UI colors accordingly.
        </ThemedText>
        <ExternalLink href="https://docs.expo.dev/develop/user-interface/color-themes/">
          <ThemedText type="link">Learn more</ThemedText>
        </ExternalLink>
      </Collapsible>
      <Collapsible title="Animations">
        <ThemedText>
          This template includes an example of an animated component. The{" "}
          <ThemedText type="defaultSemiBold">
            components/HelloWave.tsx
          </ThemedText>{" "}
          component uses the powerful{" "}
          <ThemedText type="defaultSemiBold" style={{ fontFamily: Fonts.mono }}>
            react-native-reanimated
          </ThemedText>{" "}
          library to create a waving hand animation.
        </ThemedText>
        {Platform.select({
          ios: (
            <ThemedText>
              The{" "}
              <ThemedText type="defaultSemiBold">
                components/ParallaxScrollView.tsx
              </ThemedText>{" "}
              component provides a parallax effect for the header image.
            </ThemedText>
          ),
        })}
      </Collapsible>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: "#808080",
    bottom: -90,
    left: -35,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
});
