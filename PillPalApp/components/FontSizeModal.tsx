import { Theme } from '@/constants/Theme';
import { FONT_SIZE_OPTIONS, useFontSize } from '@/context/FontSizeContext';
import { useLanguage } from '@/context/LanguageContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

interface FontSizeModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function FontSizeModal({ visible, onClose }: FontSizeModalProps) {
  const { currentFontSize, setFontSize, getFontSize } = useFontSize();
  const { t } = useLanguage();
  const [selectedFontSize, setSelectedFontSize] = useState(currentFontSize.id);

  useEffect(() => {
    if (visible) {
      setSelectedFontSize(currentFontSize.id);
    }
  }, [visible, currentFontSize]);

  // Helper function to get font size for preview based on selected option
  const getPreviewFontSize = (baseSize: number, sizeId: string) => {
    const selectedOption = FONT_SIZE_OPTIONS.find(option => option.id === sizeId);
    if (selectedOption) {
      return Math.round(baseSize * selectedOption.multiplier);
    }
    return baseSize;
  };

  const handleSave = async () => {
    await setFontSize(selectedFontSize);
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
          <Text style={[styles.headerTitle, { fontSize: getFontSize(20) }]}>{t('fontSize')}</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color={Theme.colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={[styles.description, { fontSize: getFontSize(16) }]}>
            {t('selectFontSize')}
          </Text>

          <View style={styles.optionsCard}>
            {FONT_SIZE_OPTIONS.map((option, index) => (
              <View key={option.id}>
                <TouchableOpacity
                  style={[
                    styles.optionItem,
                    selectedFontSize === option.id && styles.optionItemSelected
                  ]}
                  onPress={() => setSelectedFontSize(option.id)}
                >
                  <View style={styles.optionLeft}>
                    {/* Radio Button */}
                    <View style={styles.radioButtonContainer}>
                      <View style={[
                        styles.radioButton,
                        selectedFontSize === option.id && styles.radioButtonSelected
                      ]}>
                        {selectedFontSize === option.id && (
                          <View style={styles.radioButtonInner} />
                        )}
                      </View>
                    </View>
                    
                    <View style={styles.optionIconContainer}>
                      <Ionicons 
                        name="text-outline" 
                        size={20} 
                        color={Theme.colors.primary} 
                      />
                    </View>
                    
                    <View style={styles.optionTextContainer}>
                      <Text style={[
                        styles.optionTitle,
                        selectedFontSize === option.id && styles.optionTitleSelected,
                        { fontSize: getPreviewFontSize(16, option.id) }
                      ]}>
                        {t(option.id)}
                      </Text>
                      <Text style={[
                        styles.optionDescription,
                        { fontSize: getPreviewFontSize(14, option.id) }
                      ]}>
                        {t(`${option.id}Description`)}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
                {index < FONT_SIZE_OPTIONS.length - 1 && <View style={styles.divider} />}
              </View>
            ))}
          </View>

          {/* Preview Section */}
          <View style={styles.previewCard}>
            <Text style={[styles.previewTitle, { fontSize: getFontSize(16) }]}>{t('preview')}</Text>
            <Text style={[
              styles.previewText,
              { fontSize: getPreviewFontSize(18, selectedFontSize) }
            ]}>
              {t('previewText')}
            </Text>
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={[styles.saveButtonText, { fontSize: getFontSize(18) }]}>{t('saveFontSize')}</Text>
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
  description: {
    fontSize: 16,
    color: Theme.colors.textSecondary,
    marginBottom: Theme.spacing.lg,
    lineHeight: 22,
  },
  optionsCard: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    ...Theme.shadows.small,
    marginBottom: Theme.spacing.lg,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Theme.spacing.lg,
    minHeight: 44,
  },
  optionItemSelected: {
    backgroundColor: Theme.colors.background,
    borderRadius: Theme.borderRadius.md,
    marginHorizontal: -Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.sm,
  },
  optionLeft: {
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
  optionIconContainer: {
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
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: 2,
  },
  optionTitleSelected: {
    color: Theme.colors.primary,
  },
  optionDescription: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    lineHeight: 18,
  },
  divider: {
    height: 1,
    backgroundColor: Theme.colors.borderLight,
    marginLeft: 60,
  },
  previewCard: {
    backgroundColor: Theme.colors.surfaceLight,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    ...Theme.shadows.small,
    marginBottom: Theme.spacing.lg,
  },
  previewTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.sm,
  },
  previewText: {
    fontSize: 18,
    color: Theme.colors.textSecondary,
    lineHeight: 24,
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
