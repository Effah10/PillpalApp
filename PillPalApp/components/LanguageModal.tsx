import { Theme } from '@/constants/Theme';
import { useFontSize } from '@/context/FontSizeContext';
import { LANGUAGE_OPTIONS, useLanguage } from '@/context/LanguageContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

interface LanguageModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function LanguageModal({ visible, onClose }: LanguageModalProps) {
  const { currentLanguage, setLanguage } = useLanguage();
  const { getFontSize } = useFontSize();
  const { t } = useLanguage();
  const [selectedLanguage, setSelectedLanguage] = useState(currentLanguage.id);

  useEffect(() => {
    if (visible) {
      setSelectedLanguage(currentLanguage.id);
    }
  }, [visible, currentLanguage]);

  const handleSave = async () => {
    await setLanguage(selectedLanguage);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { fontSize: getFontSize(20) }]}>{t('language')}</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color={Theme.colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={[styles.description, { fontSize: getFontSize(16) }]}>
            {t('selectLanguage')}
          </Text>

          <ScrollView 
            style={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            <View style={styles.languagesCard}>
              {LANGUAGE_OPTIONS.map((language, index) => (
                <View key={language.id}>
                  <TouchableOpacity
                    style={[
                      styles.languageItem,
                      selectedLanguage === language.id && styles.languageItemSelected
                    ]}
                    onPress={() => setSelectedLanguage(language.id)}
                  >
                    <View style={styles.languageLeft}>
                      {/* Radio Button */}
                      <View style={styles.radioButtonContainer}>
                        <View style={[
                          styles.radioButton,
                          selectedLanguage === language.id && styles.radioButtonSelected
                        ]}>
                          {selectedLanguage === language.id && (
                            <View style={styles.radioButtonInner} />
                          )}
                        </View>
                      </View>
                      
                      <View style={styles.languageIconContainer}>
                        <Text style={styles.flagEmoji}>{language.flag}</Text>
                      </View>
                      
                      <View style={styles.languageTextContainer}>
                        <Text style={[
                          styles.languageTitle,
                          selectedLanguage === language.id && styles.languageTitleSelected,
                          { fontSize: getFontSize(16) }
                        ]}>
                          {language.name}
                        </Text>
                        <Text style={[styles.languageNativeName, { fontSize: getFontSize(14) }]}>
                          {language.nativeName}
                        </Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                  {index < LANGUAGE_OPTIONS.length - 1 && <View style={styles.divider} />}
                </View>
              ))}
            </View>
          </ScrollView>

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={[styles.saveButtonText, { fontSize: getFontSize(18) }]}>{t('saveLanguage')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
    backgroundColor: Theme.colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.borderLight,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Theme.colors.text,
  },
  closeButton: {
    padding: Theme.spacing.sm,
  },
  content: {
    flex: 1,
    paddingHorizontal: Theme.spacing.lg,
    paddingTop: Theme.spacing.lg,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  description: {
    fontSize: 16,
    color: Theme.colors.textSecondary,
    marginBottom: Theme.spacing.lg,
    lineHeight: 22,
  },
  languagesCard: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    ...Theme.shadows.small,
  },
  languageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Theme.spacing.lg,
    minHeight: 44,
  },
  languageItemSelected: {
    backgroundColor: Theme.colors.background,
    borderRadius: Theme.borderRadius.md,
    marginHorizontal: -Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.sm,
  },
  languageLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  radioButtonContainer: {
    marginRight: Theme.spacing.md,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Theme.colors.borderLight,
    backgroundColor: Theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonSelected: {
    borderColor: Theme.colors.primary,
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Theme.colors.primary,
  },
  languageIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Theme.colors.primary,
  },
  flagEmoji: {
    fontSize: 20,
  },
  languageTextContainer: {
    flex: 1,
  },
  languageTitle: {
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: 2,
  },
  languageTitleSelected: {
    color: Theme.colors.primary,
  },
  languageNativeName: {
    color: Theme.colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: Theme.colors.borderLight,
    marginLeft: 60,
  },
  saveButton: {
    backgroundColor: Theme.colors.primary,
    borderRadius: Theme.borderRadius.lg,
    paddingVertical: Theme.spacing.lg,
    marginTop: Theme.spacing.xl,
    ...Theme.shadows.medium,
  },
  saveButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: Theme.colors.white,
    textAlign: 'center',
  },
});
