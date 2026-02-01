import { Dimensions, StyleSheet } from "react-native";

const { width, height } = Dimensions.get("window");

interface ThemeColors {
  cardBackground: string;
  primaryBlue: string;
  textSecondary: string;
  textPrimary: string;
  diceBackground: string;
  diceDot: string;
}

export const createThemedStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    content: {
      flex: 1,
      position: "relative",
      backgroundColor: "transparent",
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
      transform: [{ rotate: "-20deg" }],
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
      transform: [{ rotate: "15deg" }],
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
    upperSection: {
      position: "absolute",
      top: "15%",
      left: 0,
      right: 0,
      alignItems: "center",
      zIndex: 1,
      backgroundColor: "transparent",
    },
    profileImage: {
      width: 220,
      height: 323,
      backgroundColor: "transparent",
    },
    curveContainer: {
      position: "absolute",
      bottom: "45%",
      left: 0,
      right: 0,
      height: 80,
      zIndex: 2,
    },
    curve: {
      position: "absolute",
      bottom: 0,
    },
    bottomCard: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      height: "42%",
      backgroundColor: "transparent",
    },
    cardContent: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: 32,
      paddingTop: 32,
      paddingBottom: 24,
      backgroundColor: colors.cardBackground,
      borderTopLeftRadius: 40,
      borderTopRightRadius: 40,
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: -2,
      },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 8,
    },
    mainTitle: {
      fontSize: 25,
      fontWeight: "700",
      color: colors.textPrimary,
      textAlign: "center",
      marginBottom: 12,
      lineHeight: 34,
    },
    nameText: {
      fontSize: 30,
      color: colors.primaryBlue,
    },
    subtitle: {
      fontSize: 15,
      color: colors.textSecondary,
      textAlign: "center",
      lineHeight: 22,
      marginBottom: 28,
    },
    divider: {
      width: 40,
      height: 4,
      backgroundColor: colors.primaryBlue,
      borderRadius: 2,
      marginBottom: 32,
    },
    primaryButton: {
      backgroundColor: colors.primaryBlue,
      paddingVertical: 16,
      paddingHorizontal: 50,
      borderRadius: 16,
      alignItems: "center",
      shadowColor: colors.primaryBlue,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.25,
      shadowRadius: 8,
      elevation: 6,
      hoverEffect: { scale: 1.05 },
      activeEffect: { scale: 0.95 },
    },
    buttonText: {
      fontSize: 16,
      fontWeight: "600",
      color: "white",
    },
  });
