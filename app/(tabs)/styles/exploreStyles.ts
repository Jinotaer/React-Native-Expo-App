import { StyleSheet } from "react-native";

interface ThemeColors {
  cardBackground: string;
  primaryBlue: string;
  textSecondary: string;
  textPrimary: string;
  diceBackground: string;
  diceDot: string;
  gradientStart: string;
  gradientEnd: string;
}

export const ExploreStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.cardBackground,
    },
    headerContainer: {
      position: "relative",
      height: 200,
      backgroundColor: "transparent",
    },
    titleContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      marginBottom: 16,
    },
    exploreTitle: {
      fontSize: 32,
      fontWeight: "bold",
      color: colors.textPrimary,
    },
    subtitle: {
      fontSize: 16,
      color: colors.textSecondary,
      lineHeight: 24,
      marginBottom: 24,
    },
    contentContainer: {
      paddingHorizontal: 16,
      paddingTop: 16,
    },
    sectionContainer: {
      marginBottom: 16,
    },
    collapsibleContainer: {
      backgroundColor: colors.cardBackground,
      borderRadius: 12,
      marginBottom: 12,
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    imageContainer: {
      alignItems: "center",
      marginVertical: 16,
    },
    reactLogo: {
      width: 100,
      height: 100,
      borderRadius: 8,
    },
    floatingDice: {
      position: "absolute",
      backgroundColor: colors.diceBackground,
      borderRadius: 14,
      padding: 10,
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 3,
      },
      shadowOpacity: 0.2,
      shadowRadius: 6,
      elevation: 6,
    },
    dice1: {
      width: 50,
      height: 50,
      top: "12%",
      left: "6%",
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-around",
      alignItems: "center",
    },
    dice2: {
      width: 55,
      height: 55,
      top: "8%",
      right: "8%",
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-around",
      alignItems: "center",
    },
    dice3: {
      width: 45,
      height: 45,
      top: "20%",
      right: "15%",
      transform: [{ rotate: "-10deg" }],
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-around",
      alignItems: "center",
    },
    dice4: {
      width: 48,
      height: 48,
      top: "18%",
      left: "12%",
      transform: [{ rotate: "25deg" }],
      flexDirection: "row",
      justifyContent: "space-around",
      alignItems: "center",
    },
    dot: {
      width: 7,
      height: 7,
      borderRadius: 4,
      backgroundColor: colors.diceDot,
      margin: 1,
    },
  });
