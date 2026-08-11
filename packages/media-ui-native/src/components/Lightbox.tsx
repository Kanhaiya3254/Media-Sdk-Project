import React from "react";
import {
  Modal,
  Pressable,
  View,
  Image,
  Text,
} from "react-native";

import type { MediaItem } from "./Grid";

export interface LightboxProps {
  visible: boolean;
  item: MediaItem | null;
  onClose: () => void;
  renderContent?: (item: MediaItem) => React.ReactElement | null;
}

export function Lightbox({
  visible,
  item,
  onClose,
  renderContent,
}: LightboxProps) {
  if (!item) {
    return null;
  }

  const imageUri = item.image ?? item.thumbnail ?? item.src;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close media viewer"
          onPress={onClose}
        >
          <Text>Close</Text>
        </Pressable>

        {renderContent ? (
          renderContent(item)
        ) : imageUri ? (
          <Image
            source={{ uri: imageUri }}
            accessibilityLabel={item.title ?? "Media"}
          />
        ) : null}
      </View>
    </Modal>
  );
}