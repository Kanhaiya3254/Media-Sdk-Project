import React from "react";

export interface GridProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  onLoadMore?: () => void;
  hasMore?: boolean;
  loading?: boolean;
  className?: string;
}

export function Grid<T>({
  items,
  renderItem,
  onLoadMore,
  hasMore = false,
  loading = false,
  className,
}: GridProps<T>) {
  const handleScroll = (event: React.UIEvent<HTMLDivElement>) => {
    if (!onLoadMore || !hasMore || loading) {
      return;
    }

    const element = event.currentTarget;

    const nearBottom =
      element.scrollHeight -
        element.scrollTop -
        element.clientHeight <
      200;

    if (nearBottom) {
      onLoadMore();
    }
  };

  return (
    <div
      className={className}
      onScroll={handleScroll}
      style={{
        overflowY: "auto",
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fill, minmax(220px, 1fr))",
        gap: "16px",
      }}
    >
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {renderItem(item, index)}
        </React.Fragment>
      ))}

      {loading && (
        <div role="status" aria-live="polite">
          Loading...
        </div>
      )}
    </div>
  );
}