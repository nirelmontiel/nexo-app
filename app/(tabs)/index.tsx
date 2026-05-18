Aquí tienes el código completo del componente HomeScreen.js. Copia y pega tal cual en tu proyecto Expo:

import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Pressable,
  Platform,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';
import Svg, {
  Defs,
  Pattern,
  Path,
  Rect,
  LinearGradient as SvgLinearGradient,
  Stop,
} from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  withDelay,
  Easing,
  interpolate,
} from 'react-native-reanimated';

/**
 * NEXO — Premium Silicon-Valley style landing screen
 *
 * Instalación (Expo):
 *   npx expo install expo-linear-gradient react-native-svg react-native-reanimated @react-native-masked-view/masked-view
 *
 * Recuerda añadir a babel.config.js:
 *   plugins: ['react-native-reanimated/plugin']
 */

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

// ---------- Background: subtle technical grid ----------
const GridOverlay = () => (
  <Svg
    width={SCREEN_W}
    height={SCREEN_H}
    style={StyleSheet.absoluteFill}
    pointerEvents="none"
  >
    <Defs>
      <Pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
        <Path
          d="M 48 0 L 0 0 0 48"
          fill="none"
          stroke="rgba(167, 139, 250, 0.06)"
          strokeWidth="1"
        />
      </Pattern>
      <SvgLinearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0" stopColor="#0A0612" stopOpacity="0.85" />
        <Stop offset="0.5" stopColor="#0A0612" stopOpacity="0" />
        <Stop offset="1" stopColor="#0A0612" stopOpacity="0.95" />
      </SvgLinearGradient>
    </Defs>
    <Rect width="100%" height="100%" fill="url(#grid)" />
    <Rect width="100%" height="100%" fill="url(#fade)" />
  </Svg>
);

// ---------- Animated diffused orb (blurred blob) ----------
const Orb = ({ size, colors, top, left, right, bottom, delay = 0, duration = 7000 }) => {
  const t = useSharedValue(0);

  useEffect(() => {
    t.value = withDelay(
      delay,
      withRepeat(
        withTiming(1, { duration, easing: Easing.inOut(Easing.quad) }),
        -1,
        true
      )
    );
  }, [delay, duration, t]);

  const aStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: interpolate(t.value, [0, 1], [-18, 18]) },
      { translateY: interpolate(t.value, [0, 1], [12, -12]) },
      { scale: interpolate(t.value, [0, 1], [1, 1.12]) },
    ],
    opacity: interpolate(t.value, [0, 1], [0.55, 0.85]),
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.orb,
        { width: size, height: size, borderRadius: size / 2, top, left, right, bottom },
        aStyle,
      ]}
    >
      <LinearGradient
        colors={colors}
        start={{ x: 0.1, y: 0.1 }}
        end={{ x: 0.9, y: 0.9 }}
        style={{ flex: 1, borderRadius: size / 2 }}
      />
    </Animated.View>
  );
};

// ---------- Logo con gradiente + glow animado ----------
const NexoLogo = () => {
  const glow = useSharedValue(0);
  const enter = useSharedValue(0);

  useEffect(() => {
    enter.value = withTiming(1, { duration: 900, easing: Easing.out(Easing.cubic) });
    glow.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 2200, easing: Easing.inOut(Easing.quad) }),
        withTiming(0, { duration: 2200, easing: Easing.inOut(Easing.quad) })
      ),
      -1,
      false
    );
  }, [glow, enter]);

  const entranceStyle = useAnimatedStyle(() => ({
    opacity: enter.value,
    transform: [{ translateY: interpolate(enter.value, [0, 1], [16, 0]) }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: interpolate(glow.value, [0, 1], [0.35, 0.85]),
    transform: [{ scale: interpolate(glow.value, [0, 1], [0.96, 1.06]) }],
  }));

  return (
    <Animated.View style={[styles.logoWrap, entranceStyle]}>
      <Animated.View style={[styles.logoGlow, glowStyle]} pointerEvents="none">
        <LinearGradient
          colors={['rgba(167,139,250,0.55)', 'rgba(56,189,248,0.35)', 'transparent']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.logoGlowGradient}
        />
      </Animated.View>

      <MaskedView
        maskElement={
          <View style={styles.maskContainer}>
            <Text style={styles.logoMaskText}>NEXO</Text>
          </View>
        }
      >
        <LinearGradient
          colors={['#E9D5FF', '#A78BFA', '#7C3AED', '#22D3EE']}
          locations={[0, 0.4, 0.7, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={[styles.logoMaskText, { opacity: 0 }]}>NEXO</Text>
        </LinearGradient>
      </MaskedView>

      <View style={styles.underlineWrap}>
        <LinearGradient
          colors={['transparent', '#A78BFA', '#22D3EE', 'transparent']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.underline}
        />
      </View>
    </Animated.View>
  );
};

// ---------- CTA principal ----------
const CTAButton = ({ onPress }) => {
  const press = useSharedValue(0);
  const enter = useSharedValue(0);

  useEffect(() => {
    enter.value = withDelay(450, withTiming(1, { duration: 700, easing: Easing.out(Easing.cubic) }));
  }, [enter]);

  const enterStyle = useAnimatedStyle(() => ({
    opacity: enter.value,
    transform: [{ translateY: interpolate(enter.value, [0, 1], [12, 0]) }],
  }));

  const pressStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(press.value, [0, 1], [1, 0.97]) }],
  }));

  return (
    <Animated.View style={[enterStyle, pressStyle]}>
      <Pressable
        onPress={onPress}
        onPressIn={() => (press.value = withTiming(1, { duration: 120 }))}
        onPressOut={() => (press.value = withTiming(0, { duration: 180 }))}
        style={styles.ctaPressable}
      >
        <LinearGradient
          colors={['#A78BFA', '#7C3AED']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.ctaButton}
        >
          <Text style={styles.ctaText}>Comenzar</Text>
          <Text style={styles.ctaArrow}>→</Text>
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
};

// ---------- Status pill ----------
const StatusPill = () => {
  const enter = useSharedValue(0);
  const dot = useSharedValue(0);

  useEffect(() => {
    enter.value = withTiming(1, { duration: 700, easing: Easing.out(Easing.cubic) });
    dot.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1100 }),
        withTiming(0.3, { duration: 1100 })
      ),
      -1,
      false
    );
  }, [enter, dot]);

  const enterStyle = useAnimatedStyle(() => ({
    opacity: enter.value,
    transform: [{ translateY: interpolate(enter.value, [0, 1], [-8, 0]) }],
  }));

  const dotStyle = useAnimatedStyle(() => ({ opacity: dot.value }));

  return (
    <Animated.View style={[styles.pill, enterStyle]}>
      <Animated.View style={[styles.pillDot, dotStyle]} />
      <Text style={styles.pillText}>BETA · v1.0</Text>
    </Animated.View>
  );
};

// ---------- Main screen ----------
export default function HomeScreen() {
  const subtitleAnim = useSharedValue(0);
  const footerAnim = useSharedValue(0);

  useEffect(() => {
    subtitleAnim.value = withDelay(250, withTiming(1, { duration: 800, easing: Easing.out(Easing.cubic) }));
    footerAnim.value = withDelay(700, withTiming(1, { duration: 800, easing: Easing.out(Easing.cubic) }));
  }, [subtitleAnim, footerAnim]);

  const subtitleStyle = useAnimatedStyle(() => ({
    opacity: subtitleAnim.value,
    transform: [{ translateY: interpolate(subtitleAnim.value, [0, 1], [10, 0]) }],
  }));

  const footerStyle = useAnimatedStyle(() => ({
    opacity: interpolate(footerAnim.value, [0, 1], [0, 0.6]),
  }));

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0612" />

      <LinearGradient
        colors={['#0A0612', '#120821', '#0A0612']}
        locations={[0, 0.55, 1]}
        style={StyleSheet.absoluteFill}
      />

      <Orb
        size={420}
        top={-120}
        left={-140}
        delay={0}
        duration={8000}
        colors={['rgba(124, 58, 237, 0.55)', 'rgba(124, 58, 237, 0)']}
      />
      <Orb
        size={360}
        bottom={-100}
        right={-120}
        delay={400}
        duration={9000}
        colors={['rgba(34, 211, 238, 0.35)', 'rgba(34, 211, 238, 0)']}
      />
      <Orb
        size={260}
        top={SCREEN_H * 0.35}
        right={-80}
        delay={900}
        duration={7000}
        colors={['rgba(236, 72, 153, 0.25)', 'rgba(236, 72, 153, 0)']}
      />

      <GridOverlay />

      <View style={styles.content}>
        <StatusPill />

        <View style={styles.heroBlock}>
          <NexoLogo />
          <Animated.Text style={[styles.subtitle, subtitleStyle]}>
            Conecta tu mundo.{'  '}
            <Text style={styles.subtitleAccent}>Organiza tu futuro.</Text>
          </Animated.Text>
        </View>

        <View style={styles.actions}>
          <CTAButton onPress={() => {}} />
          <Pressable hitSlop={10} onPress={() => {}}>
            <Text style={styles.secondaryLink}>Ya tengo una cuenta</Text>
          </Pressable>
        </View>

        <Animated.View style={[styles.footer, footerStyle]}>
          <View style={styles.footerDivider} />
          <Text style={styles.footerText}>
            DISEÑADO EN  ·  SAN FRANCISCO  ·  2026
          </Text>
        </Animated.View>
      </View>
    </View>
  );
}

// ---------- Styles ----------
const FONT_DISPLAY = Platform.select({
  ios: 'Helvetica Neue',
  android: 'sans-serif-medium',
  default: 'System',
});
const FONT_MONO = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0612' },

  orb: { position: 'absolute', overflow: 'hidden' },

  content: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: Platform.OS === 'ios' ? 72 : 56,
    paddingBottom: 40,
    justifyContent: 'space-between',
  },

  pill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(167, 139, 250, 0.25)',
    backgroundColor: 'rgba(167, 139, 250, 0.06)',
  },
  pillDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#22D3EE',
    marginRight: 8,
    shadowColor: '#22D3EE',
    shadowOpacity: 0.9,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 0 },
  },
  pillText: {
    color: 'rgba(226, 232, 240, 0.85)',
    fontSize: 11,
    letterSpacing: 2,
    fontFamily: FONT_MONO,
    fontWeight: '600',
  },

  heroBlock: { alignItems: 'flex-start' },
  logoWrap: { alignSelf: 'flex-start', position: 'relative' },
  logoGlow: {
    position: 'absolute',
    top: -30,
    left: -40,
    right: -40,
    bottom: -30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoGlowGradient: { flex: 1, borderRadius: 200, opacity: 0.7 },
  maskContainer: { backgroundColor: 'transparent' },
  logoMaskText: {
    fontSize: 96,
    fontWeight: '800',
    letterSpacing: -4,
    fontFamily: FONT_DISPLAY,
    color: 'black',
    includeFontPadding: false,
    lineHeight: 100,
  },
  underlineWrap: { marginTop: 6, height: 2, width: 110 },
  underline: { flex: 1, height: 2, borderRadius: 2 },

  subtitle: {
    marginTop: 28,
    fontSize: 19,
    lineHeight: 28,
    color: 'rgba(226, 232, 240, 0.75)',
    fontWeight: '300',
    letterSpacing: 0.2,
    maxWidth: 340,
    fontFamily: FONT_DISPLAY,
  },
  subtitleAccent: { color: '#FFFFFF', fontWeight: '500' },

  actions: { alignItems: 'flex-start', gap: 18 },
  ctaPressable: {
    borderRadius: 999,
    shadowColor: '#7C3AED',
    shadowOpacity: 0.55,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 12 },
    elevation: 12,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.4,
    marginRight: 10,
    fontFamily: FONT_DISPLAY,
  },
  ctaArrow: { color: '#FFFFFF', fontSize: 18, fontWeight: '500' },
  secondaryLink: {
    color: 'rgba(226, 232, 240, 0.6)',
    fontSize: 14,
    letterSpacing: 0.3,
    fontFamily: FONT_DISPLAY,
    textDecorationLine: 'underline',
    textDecorationColor: 'rgba(167,139,250,0.4)',
  },

  footer: { alignItems: 'center' },
  footerDivider: {
    width: 36,
    height: 1,
    backgroundColor: 'rgba(167, 139, 250, 0.4)',
    marginBottom: 14,
  },
  footerText: {
    color: 'rgba(226, 232, 240, 0.55)',
    fontSize: 10,
    letterSpacing: 3,
    fontFamily: FONT_MONO,
    fontWeight: '500',
  },
});
