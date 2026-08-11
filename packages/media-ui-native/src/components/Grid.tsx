import React from "react";
import {
  FlatList,
  Image,
  Pressable,
  View,
  type ListRenderItem,
} from "react-native";

export interface MediaItem {
  id: number | string;
  type?: "photo" | "video";
  image?: string;
  thumbnail?: string;
  src?: string;
  title?: string;
}

export interface GridProps {
  items: MediaItem[];
  columns?: number;
  onItemPress?: (item: MediaItem) => void;
  onLoadMore?: () => void;
  loading?: boolean;
  keyExtractor?: (item: MediaItem, index: number) => string;
  renderItem?: (item: MediaItem) => React.ReactElement | null;
}

export function Grid({
  items,
  columns = 2,
  onItemPress,
  onLoadMore,
  loading = false,
  keyExtractor,
  renderItem,
}: GridProps) {
  const renderGridItem: ListRenderItem<MediaItem> = ({ item }) => {
    if (renderItem) {
      return (
        <Pressable onPress={() => onItemPress?.(item)}>
          {renderItem(item)}
        </Pressable>
      );
    }

    const imageUri = item.image ?? item.thumbnail ?? item.src;

    return (
      <Pressable onPress={() => onItemPress?.(item)}>
        <View>
          {imageUri ? (
            <Image
              source={{ uri: imageUri }}
              accessibilityLabel={item.title ?? "Media item"}
            />
          ) : null}
        </View>
      </Pressable>
    );
  };

  return (
    <FlatList
      data={items}
      numColumns={columns}
      keyExtractor={(item, index) =>
        keyExtractor?.(item, index) ?? String(item.id)
      }
      renderItem={renderGridItem}
      onEndReached={onLoadMore}
      onEndReachedThreshold={0.7}
      refreshing={loading}
      scrollEnabled
    />
  );
}