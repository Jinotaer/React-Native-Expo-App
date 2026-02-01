import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import { Dimensions } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";
import { createThemedStyles } from "./styles/indexStyles";

const { width, height } = Dimensions.get("window");

export default function HomeScreen() {
  // Get theme colors
  const gradientStart = useThemeColor({}, "gradientStart");
  const gradientEnd = useThemeColor({}, "gradientEnd");
  const cardBackground = useThemeColor({}, "cardBackground");
  const primaryBlue = useThemeColor({}, "primaryBlue");
  const textSecondary = useThemeColor({}, "textSecondary");
  const textPrimary = useThemeColor({}, "textPrimary");
  const diceBackground = useThemeColor({}, "diceBackground");
  const diceDot = useThemeColor({}, "diceDot");

  // Create themed styles
  const styles = createThemedStyles({
    cardBackground,
    primaryBlue,
    textSecondary,
    textPrimary,
    diceBackground,
    diceDot,
  });

  return (
    <LinearGradient
      colors={[gradientStart, gradientEnd]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <ThemedView style={styles.content}>
        {/* Floating dice elements */}
        <ThemedView style={[styles.floatingDice, styles.dice1]}>
          <ThemedView style={styles.dot} />
          <ThemedView style={styles.dot} />
        </ThemedView>
        <ThemedView style={[styles.floatingDice, styles.dice2]}>
          <ThemedView style={styles.dot} />
          <ThemedView style={styles.dot} />
          <ThemedView style={styles.dot} />
          <ThemedView style={styles.dot} />
        </ThemedView>
        <ThemedView style={[styles.floatingDice, styles.dice3]}>
          <ThemedView style={styles.dot} />
          <ThemedView style={styles.dot} />
          <ThemedView style={styles.dot} />
        </ThemedView>
        <ThemedView style={[styles.floatingDice, styles.dice4]}>
          <ThemedView style={styles.dot} />
          <ThemedView style={styles.dot} />
        </ThemedView>

        {/* Profile Image in Upper Area */}
        <ThemedView style={styles.upperSection}>
          <Image
            source={require("@/assets/images/taer.png")}
            style={styles.profileImage}
          />
        </ThemedView>

        {/* Large Bottom White Card */}
        <ThemedView style={styles.bottomCard}>
          <ThemedView style={styles.cardContent}>
            <ThemedText style={styles.mainTitle}>
              Hello, I am{" "}
              <ThemedText style={styles.nameText}>{""}Jino A. Taer</ThemedText>
              {"\n"}BSIT-3A
            </ThemedText>
            <ThemedText style={styles.subtitle}>
              Bachelor of Science in Information Technology
            </ThemedText>

            <ThemedView style={styles.divider} />

            <Link href="/explore" asChild>
              <ThemedView style={styles.primaryButton}>
                <ThemedText style={styles.buttonText}>
                  View Portfolio
                </ThemedText>
              </ThemedView>
            </Link>
          </ThemedView>
        </ThemedView>
      </ThemedView>
    </LinearGradient>
  );
}
