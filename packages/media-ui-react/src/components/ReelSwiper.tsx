import React, { useState } from "react";

export interface ReelSwiperProps<T> {
  items: T[];
  renderItem: (
    item: T,
    index: number,
    isActive: boolean
  ) => React.ReactNode;
  onActiveItemChange?: (item: T, index: number) => void;
  className?: string;
}

export function ReelSwiper<T>({
  items,
  renderItem,
  onActiveItemChange,
  className,
}: ReelSwiperProps<T>) {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const element = event.currentTarget;

    const index = Math.round(
      element.scrollTop /
        Math.max(element.clientHeight, 1)
    );

    if (
      index !== activeIndex &&
      index >= 0 &&
      index < items.length
    ) {
      setActiveIndex(index);
      onActiveItemChange?.(items[index], index);
    }
  };

  return (
    <div
      className={className}
      onScroll={handleScroll}
      style={{
        height: "100%",
        overflowY: "auto",
        scrollSnapType: "y mandatory",
      }}
    >
      {items.map((item, index) => (
        <div
          key={index}
          style={{
            height: "100%",
            scrollSnapAlign: "start",
          }}
        >
          {renderItem(item, index, index === activeIndex)}
        </div>
      ))}
    </div>
  );
}