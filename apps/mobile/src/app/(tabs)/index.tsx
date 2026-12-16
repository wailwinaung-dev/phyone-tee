import { useState } from 'react';
import { Button, Modal, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/AppText';
import { Playground } from '@/dev/Playground';
import { colors } from '@/theme/colors';
import { layout, spacing } from '@/theme/spacing';

export default function HomeScreen() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <View style={styles.container}>
      <AppText variant="heading" style={styles.title}>
        PhyoneTee
      </AppText>

      <AppText style={styles.subtitle}>
        Family Finance Tracker
      </AppText>

      {__DEV__ && (
        <>
          <Button
            title="Open Playground"
            onPress={() => setIsOpen(true)}
          />

          <Modal
            visible={isOpen}
            animationType="slide"
            onRequestClose={() => setIsOpen(false)}
          >
            <SafeAreaView style={styles.modal}>
              <Button
                title="Close"
                onPress={() => setIsOpen(false)}
              />

              <Playground />
            </SafeAreaView>
          </Modal>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: layout.screenPadding,
    gap: spacing[12],
  },
  title: {
    color: colors.accent,
  },
  subtitle: {
    color: colors.textOnPrimary,
  },
  modal: {
    flex: 1,
    backgroundColor: colors.background,
  },
});