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
          autem ex, deleniti ipsum ipsa, iste nisi, aliquam incidunt? Numquam
          debitis perferendis, deleniti, aliquam recusandae fugit voluptas
          laboriosam enim ad expedita laudantium natus commodi deserunt illum
          optio culpa dignissimos! Velit sunt adipisci rem ex asperiores
          laboriosam vel, nesciunt illo. Inventore numquam optio et, architecto
          unde delectus ipsa obcaecati perferendis voluptatem quisquam alias
          nihil ducimus quos hic beatae sapiente natus consequuntur minima
          soluta assumenda harum, quam nobis. Reprehenderit veniam neque dicta
          hic quis, consequatur sint voluptatem. Enim aperiam natus, blanditiis,
          excepturi odit eaque nesciunt aut, accusantium repudiandae id tempora
          eius totam ullam dolore iure fugiat reprehenderit minus perferendis
          dicta quia quae? Aliquid quis ad eveniet fugiat iusto debitis minima
          laboriosam soluta nesciunt reprehenderit? Voluptatibus rem animi fugit
          molestias? Perferendis fuga, recusandae nulla excepturi iste quia
          dolor dolore, id unde labore iure tenetur ad beatae neque ut! Nostrum
          accusantium, ab illum tenetur voluptatibus culpa soluta assumenda odio
          laboriosam voluptatem fuga iste minus provident ratione nam quibusdam
          sapiente? Repudiandae veritatis totam voluptatibus laudantium est
          eveniet cum iste quam blanditiis eius quas facilis, labore delectus ab
          aspernatur nobis voluptas ut officiis reprehenderit non fugiat.
          Voluptates laborum sit aliquid. Cupiditate magni et nihil ipsam quis
          veniam asperiores quidem cum dignissimos commodi veritatis earum velit
          eveniet reprehenderit inventore sapiente odit iste sequi consequuntur
          illo quam, incidunt harum ad neque. Odit quibusdam doloremque debitis
          officiis a odio perspiciatis veniam laborum, quaerat laboriosam
          voluptatibus, voluptate accusamus cumque deleniti dolore aliquam vero
          perferendis fugit fugiat aperiam eos dolor quos. Fugiat quasi
          quibusdam modi consectetur amet ut, aliquid optio, dolores aperiam
          explicabo quaerat ipsam ipsum totam neque error minus sit labore? Esse
          adipisci sint nostrum quam cumque similique mollitia qui nam,
          officiis, alias in impedit distinctio tempore reprehenderit sequi
          omnis quaerat, iure rem earum quis doloribus! Soluta laborum quia
          tenetur consectetur numquam, illo voluptatibus praesentium dolorem
          illum fuga distinctio, aspernatur, voluptate nihil. Eum odio quasi
          enim quaerat assumenda doloremque unde nostrum animi impedit alias
          repudiandae veritatis debitis, nemo facere voluptates quis perferendis
          a, at consequuntur placeat ea officia ratione voluptas reprehenderit.
          Animi quia possimus eligendi laborum ad adipisci voluptatem dolorum
          alias nisi sunt ullam blanditiis optio, perspiciatis repellendus id,
          laudantium rem. Tempore, quisquam sit possimus quo magnam provident
          nobis corporis. Dolorum recusandae doloribus incidunt minima quas
          laboriosam! Quasi expedita iusto consequatur commodi nostrum natus
          cupiditate possimus mollitia deleniti earum laboriosam, rem
          perspiciatis assumenda tempora. Dolor tempore unde harum natus eum?
          Enim laborum error, ducimus ratione assumenda, illum, nulla recusandae
          minima praesentium iure quibusdam sapiente iste nemo fuga voluptatum
          esse? Iusto dolores tempora incidunt assumenda tenetur! Similique
          praesentium maxime delectus! Neque similique quisquam recusandae
          doloribus ipsam porro debitis cupiditate magnam, et vitae a officiis
          nisi quos blanditiis facere repudiandae molestias quaerat culpa quasi
          dolore? Porro modi ratione neque architecto alias nostrum! Est earum
          delectus iure provident commodi dignissimos dolor dolorem eos nisi a,
          error eligendi vero ipsa fugiat rerum cupiditate quibusdam laborum
          nihil eum, itaque adipisci quis impedit sint. Ea, veritatis nulla
          distinctio fugit eveniet dolores impedit animi labore nam harum
          repudiandae dolorum in numquam illo porro neque nobis accusamus. Fugit
          facere vero harum placeat, architecto cumque earum, aperiam animi
          pariatur non ex cupiditate quam quisquam quae, et accusamus dolor
          mollitia sunt repellat iure commodi recusandae. Eligendi, aut. Nihil
          veritatis atque maiores quis commodi ullam doloremque. Eaque officia
          illo dolorum animi autem, ut iure est earum. Magnam, magni! A aperiam
          ex, officia dolores maxime cupiditate fuga sit quisquam similique eos
          cumque molestiae voluptatibus perspiciatis dicta magni, sequi ipsum
          mollitia ipsam pariatur deserunt reprehenderit laudantium aspernatur
          alias possimus. Dolorum aut cumque illo deserunt placeat est beatae
          praesentium modi architecto repellendus dignissimos cupiditate nisi
          officia harum, laudantium dolores adipisci iusto sapiente molestiae
          fuga corrupti error iste quis alias! Ducimus temporibus tempore, sunt
          at veniam consequuntur dolorum vero perferendis hic odio quia aliquam
          consequatur nam voluptatibus quidem, corporis quo ratione. Quos
          repellat in sapiente nisi architecto quia voluptatum modi ullam ipsam
          nesciunt quam, rerum saepe facilis accusamus aspernatur, labore at
          odit nihil quas veniam laboriosam! Deserunt laborum dicta fugiat
          maiores provident exercitationem ducimus? Aperiam iusto quisquam quasi
          laudantium est ipsa inventore rem perferendis ducimus itaque beatae
          provident error laboriosam ex fugit voluptate porro, cum dignissimos
          molestias libero natus. Dolore, eum provident expedita nesciunt
          impedit minima hic ratione deserunt libero incidunt numquam
          reprehenderit aliquid repellat, iusto sunt obcaecati explicabo
          perspiciatis veritatis rem maxime enim? Modi tempore impedit in a
          cupiditate placeat ratione vitae, autem deleniti, officia harum
          repellendus accusantium inventore, quis unde quo distinctio numquam
          totam at nobis laboriosam? Consequatur quasi voluptatibus aperiam ad
          expedita sit vero architecto quaerat inventore, dolore recusandae
          voluptatem iure cupiditate sunt optio, vel aliquid debitis alias,
          numquam cum. Quas, soluta saepe dicta, earum fugit deserunt excepturi
          neque recusandae tempore reprehenderit consequuntur nemo sunt deleniti
          quasi voluptas corrupti quae repudiandae voluptate aspernatur
          necessitatibus beatae illo, sapiente praesentium? Sunt nobis soluta
          quidem alias ipsam ipsum reprehenderit obcaecati nisi maxime
          perferendis, hic dolorem quae eveniet architecto, tempore delectus,
          neque enim fuga accusantium consequuntur ut debitis repellat et
          aspernatur. Qui quaerat mollitia exercitationem aut tempora quae velit
          fuga a. Deleniti expedita itaque voluptatem illo. Suscipit, culpa
          perspiciatis consequuntur ut fugit esse ipsam, rerum voluptates
          ducimus quae ratione vel optio natus! Id neque voluptatum sunt dolorem
          at enim alias dolorum corrupti, iste voluptas. Praesentium, animi
          distinctio! Ut vel quis eius dolorem beatae? Et molestiae reiciendis,
          vel placeat quidem odit voluptatem nemo impedit labore corporis eos
          esse necessitatibus ipsam iste qui, ut mollitia deserunt rerum eius
          modi sed accusantium autem. Qui inventore id, quisquam optio sapiente
          maiores aperiam quaerat facilis, modi amet beatae hic nulla
          consequuntur laudantium iure labore? Cumque, facilis sit ducimus est
          fuga soluta itaque labore quaerat quod magni iure numquam asperiores!
          Fugiat cumque dicta, possimus veniam animi nemo minus repellat beatae,
          nobis esse quo, tempore qui! Ab qui, culpa tenetur impedit natus
          deserunt libero cum consequuntur sed eos consectetur cumque, voluptas
          quae repellendus, animi quaerat. Sed, officia beatae?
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
