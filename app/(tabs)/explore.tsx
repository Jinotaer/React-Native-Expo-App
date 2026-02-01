import { Image } from "expo-image";
import { useRef } from "react";
import { Animated, TouchableOpacity } from "react-native";

import { ExternalLink } from "@/components/external-link";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Collapsible } from "@/components/ui/collapsible";
import { useThemeColor } from "@/hooks/use-theme-color";
import { ExploreStyles } from "./styles/exploreStyles";

export default function TabTwoScreen() {
  // Animation refs for dice hover effects
  const dice1Scale = useRef(new Animated.Value(1)).current;
  const dice2Scale = useRef(new Animated.Value(1)).current;

  // Hover effect functions
  const animateDicePress = (scaleValue: Animated.Value, scale: number) => {
    Animated.spring(scaleValue, {
      toValue: scale,
      useNativeDriver: true,
      tension: 300,
      friction: 8,
    }).start();
  };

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
  const styles = ExploreStyles({
    cardBackground,
    primaryBlue,
    textSecondary,
    textPrimary,
    diceBackground,
    diceDot,
    gradientStart,
    gradientEnd,
  });

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: gradientStart, dark: gradientStart }}
      headerImage={
        <ThemedView>
          <TouchableOpacity
            activeOpacity={1}
            onPressIn={() => animateDicePress(dice1Scale, 0.9)}
            onPressOut={() => animateDicePress(dice1Scale, 1)}
          >
            <Animated.View
              style={[
                styles.floatingDice,
                styles.dice1,
                { transform: [{ scale: dice1Scale }, { rotate: "-20deg" }] },
              ]}
            >
              <ThemedView style={styles.dot} />
              <ThemedView style={styles.dot} />
              <ThemedView style={styles.dot} />
            </Animated.View>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={1}
            onPressIn={() => animateDicePress(dice2Scale, 0.9)}
            onPressOut={() => animateDicePress(dice2Scale, 1)}
          >
            <Animated.View
              style={[
                styles.floatingDice,
                styles.dice2,
                { transform: [{ scale: dice2Scale }, { rotate: "15deg" }] },
              ]}
            >
              <ThemedView style={styles.dot} />
              <ThemedView style={styles.dot} />
              <ThemedView style={styles.dot} />
              <ThemedView style={styles.dot} />
              <ThemedView style={styles.dot} />
            </Animated.View>
          </TouchableOpacity>
          {/* <ThemedView style={[styles.floatingDice, styles.dice3]}>
            <ThemedView style={styles.dot} />
            <ThemedView style={styles.dot} />
            <ThemedView style={styles.dot} />
            <ThemedView style={styles.dot} />
            <ThemedView style={styles.dot} />
            <ThemedView style={styles.dot} />
          </ThemedView> */}
          {/* <ThemedView style={[styles.floatingDice, styles.dice4]}>
            <ThemedView style={styles.dot} />
            <ThemedView style={styles.dot} />
          </ThemedView> */}
        </ThemedView>
      }
    >
      <ThemedView style={styles.contentContainer}>
        <ThemedView style={styles.titleContainer}>
          <ThemedText style={styles.exploreTitle}>My Porfolio</ThemedText>
        </ThemedView>
        <ThemedText style={styles.subtitle}>
          Welcome to my portfolio. Explore my projects, skills, and experience
          in software development.
        </ThemedText>
        <ThemedView style={styles.sectionContainer}>
          <Collapsible title="About Me">
            <ThemedText>
              I'm a passionate{" "}
              <ThemedText type="defaultSemiBold">BSIT-3A student</ThemedText>{" "}
              specializing in mobile app development and web technologies.
            </ThemedText>
            <ThemedText>
              Currently pursuing my{" "}
              <ThemedText type="defaultSemiBold">
                Bachelor of Science in Information Technology
              </ThemedText>{" "}
              with a focus on modern development frameworks.
            </ThemedText>
          </Collapsible>
        </ThemedView>
        <ThemedView style={styles.sectionContainer}>
          <Collapsible title="Skills & Technologies">
            <ThemedText>
              <ThemedText type="defaultSemiBold">
                Mobile Development:
              </ThemedText>{" "}
              React Native, Expo, TypeScript, JavaScript
            </ThemedText>
            <ThemedText>
              <ThemedText type="defaultSemiBold">Web Development:</ThemedText>{" "}
              HTML, CSS, React, Node.js
            </ThemedText>
            <ThemedText>
              <ThemedText type="defaultSemiBold">Tools & Platforms:</ThemedText>{" "}
              Git, GitHub, VS Code, Firebase
            </ThemedText>
          </Collapsible>
        </ThemedView>
        <ThemedView style={styles.sectionContainer}>
          <Collapsible title="Featured Projects">
            <ThemedText>
              <ThemedText type="defaultSemiBold">
                Personal Portfolio App
              </ThemedText>
            </ThemedText>
            <ThemedText>
              A React Native mobile application showcasing my profile and work.
              Built with Expo, TypeScript, and modern UI design principles.
            </ThemedText>
            <ThemedView style={styles.imageContainer}>
              <Image
                source={require("@/assets/images/react-logo.png")}
                style={styles.reactLogo}
              />
            </ThemedView>
            <ThemedText>
              <ThemedText type="defaultSemiBold">Technologies:</ThemedText>{" "}
              React Native, Expo, TypeScript, Linear Gradients
            </ThemedText>
          </Collapsible>
        </ThemedView>
        <ThemedView style={styles.sectionContainer}>
          <Collapsible title="Education & Experience">
            <ThemedText>
              <ThemedText type="defaultSemiBold">Current Studies</ThemedText>
            </ThemedText>
            <ThemedText>
              Bachelor of Science in Information Technology (BSIT-3A){"\n"}
              Focusing on software development, mobile applications, and modern
              web technologies.
            </ThemedText>
            <ThemedText>
              <ThemedText type="defaultSemiBold">Learning Focus:</ThemedText>{" "}
              React Native development, TypeScript, mobile UI/UX design, and
              cross-platform applications.
            </ThemedText>
          </Collapsible>
        </ThemedView>
        <ThemedView style={styles.sectionContainer}>
          <Collapsible title="Get In Touch">
            <ThemedText>
              I&apos;m always interested in connecting with fellow developers
              and exploring new opportunities.
            </ThemedText>
            <ThemedText>
              <ThemedText type="defaultSemiBold">
                Let&apos;s Connect:
              </ThemedText>{" "}
              Whether you have a project in mind, want to collaborate, or just
              want to say hello, I&apos;d love to hear from you.
            </ThemedText>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {}}
              style={{ marginTop: 8 }}
            >
              <ExternalLink href="mailto:2301106754@student.buksu.edu.ph">
                <ThemedText type="link">Send me an email</ThemedText>
              </ExternalLink>
            </TouchableOpacity>
          </Collapsible>
        </ThemedView>
      </ThemedView>
    </ParallaxScrollView>
  );
}
