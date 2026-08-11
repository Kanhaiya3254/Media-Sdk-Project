import React, { useCallback } from "react";
import {
  FlatList,
  View,
  Dimensions,
  type ListRenderItem,
} from "react-native";

import type { MediaItem } from "./Grid";

export interface ReelSwiperProps {
  items: MediaItem[];
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  onItemPress?: (item: MediaItem, index: number) => void;
  renderItem?: (
    item: MediaItem,
    index: number
  ) => React.ReactElement | null;
  keyExtractor?: (item: MediaItem, index: number) => string;
}

const { height } = Dimensions.get("window");

export function ReelSwiper({
  items,
  activeIndex = 0,
  onActiveIndexChange,
  onItemPress,
  renderItem,
  keyExtractor,
}: ReelSwiperProps) {
  const renderReelItem: ListRenderItem<MediaItem> = useCallback(
    ({ item, index }) => {
      return (
        <View
          style={{
            height,
          }}
        >
          {renderItem ? renderItem(item, index) : null}
        </View>
      );
    },
    [renderItem, height]
  );

  return (
    <FlatList
      data={items}
      pagingEnabled
      showsVerticalScrollIndicator={false}
      snapToInterval={height}
      decelerationRate="fast"
      initialScrollIndex={activeIndex}
      keyExtractor={(item, index) =>
        keyExtractor?.(item, index) ?? String(item.id)
      }
      renderItem={renderReelItem}
      onMomentumScrollEnd={(event) => {
        const index = Math.round(
          event.nativeEvent.contentOffset.y / height
        );

        onActiveIndexChange?.(index);
      }}
      onScrollToIndexFailed={() => {
        // Ignore invalid initial index.
      }}
    />
  );
}