import { SUPPORTED_LANGUAGES, useLanguage, type Language } from "@/stores/useLanguage";
import { useAppTheme } from "@/context/ThemeContext";
import { XIcon } from "lucide-react-native";
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface LanguagePickerModalProps {
  visible: boolean;
  onClose: () => void;
}

export function LanguagePickerModal({
  visible,
  onClose,
}: LanguagePickerModalProps) {
  const { selectedLanguage, setSelectedLanguage } = useLanguage();
  const { isDarkMode } = useAppTheme();

  const bgColor = isDarkMode ? "#111723" : "#F3F4F6";
  const cardBg = isDarkMode ? "#1F2937" : "#FFFFFF";
  const textColor = isDarkMode ? "#FFFFFF" : "#111827";
  const subTextColor = isDarkMode ? "#9CA3AF" : "#6B7280";
  const borderColor = isDarkMode ? "#374151" : "#E5E7EB";

  const handleSelect = (lang: Language) => {
    setSelectedLanguage(lang);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={[styles.container, { backgroundColor: bgColor }]}>
        <View style={[styles.header, { borderBottomColor: borderColor }]}>
          <Text style={[styles.headerTitle, { color: textColor }]}>
            Select Language
          </Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <XIcon size={22} color={subTextColor} />
          </TouchableOpacity>
        </View>

        <FlatList
          data={SUPPORTED_LANGUAGES}
          keyExtractor={(item) => item.code}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => {
            const isSelected = selectedLanguage.code === item.code;
            return (
              <TouchableOpacity
                onPress={() => handleSelect(item)}
                style={[
                  styles.languageItem,
                  {
                    backgroundColor: cardBg,
                    borderColor: isSelected ? "#E0241C" : borderColor,
                    borderWidth: isSelected ? 2 : 1,
                  },
                ]}
              >
                <View>
                  <Text style={[styles.languageName, { color: textColor }]}>
                    {item.name}
                  </Text>
                  <Text style={[styles.nativeName, { color: subTextColor }]}>
                    {item.nativeName}
                  </Text>
                </View>
                {isSelected && (
                  <View style={styles.selectedDot} />
                )}
              </TouchableOpacity>
            );
          }}
        />
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  closeButton: {
    padding: 4,
  },
  listContent: {
    padding: 16,
    gap: 10,
  },
  languageItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderRadius: 10,
    elevation: 1,
  },
  languageName: {
    fontSize: 15,
    fontWeight: "500",
  },
  nativeName: {
    fontSize: 13,
    marginTop: 2,
  },
  selectedDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#E0241C",
  },
});
