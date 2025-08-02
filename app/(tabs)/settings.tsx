import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import useTheme from '@/hooks/useTheme';
import { createSettingsStyles } from '@/assets/styles/settings.styles';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProgressStats from '@/components/ProgessStats';
import Preferences from '@/components/Preferences';

const settings = () => {
  const { colors } = useTheme();
  const settingsStyles = createSettingsStyles(colors);
  return (
<LinearGradient colors={colors.gradients.background} style={settingsStyles.container}>
        <SafeAreaView style={settingsStyles.safeArea}>
        {/* HEADER */}
        <View style={settingsStyles.header}>
          <View style={settingsStyles.titleContainer}>
            <LinearGradient colors={colors.gradients.primary} style={settingsStyles.iconContainer}>
              <Ionicons name="settings" size={28} color="#ffffff" />
            </LinearGradient>
            <Text style={settingsStyles.title}>Settings</Text>
          </View>
        </View>
        <ScrollView
        style={settingsStyles.scrollView}
        >
<ProgressStats/>
<Preferences/>
        </ScrollView>
          </SafeAreaView>
  </LinearGradient>
  )
}

export default settings