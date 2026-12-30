import React, { useRef, useState } from "react";
import { View, ScrollView } from "react-native";
import { colors } from "../theme/colors";

// Circular (looping) swipe carousel. Pass each card as a child; every card
// fills the carousel's full width. Swiping past the last card wraps to the
// first and vice versa: the pages are [last, ...cards, first], and landing on
// either clone silently jumps to the matching real card.
export default function Carousel({ children, style, initialIndex = 0, dotColor = colors.dim2, activeDotColor = colors.text }) {
  const cards = React.Children.toArray(children);
  const n = cards.length;
  const pages = n > 1 ? [cards[n - 1], ...cards, cards[0]] : cards;
  const start = Math.min(Math.max(initialIndex, 0), Math.max(n - 1, 0)); // card to open on

  const [width, setWidth] = useState(0);
  const [index, setIndex] = useState(start); // which real card is showing
  const scrollRef = useRef(null);
  const initializedWidth = useRef(0);

  // Open on card `start` (page start + 1, past the leading clone).
  const onContentSizeChange = (contentWidth) => {
    if (n > 1 && width && contentWidth >= width * pages.length && initializedWidth.current !== width) {
      initializedWidth.current = width;
      scrollRef.current?.scrollTo({ x: (start + 1) * width, animated: false });
    }
  };

  const onMomentumScrollEnd = (e) => {
    if (!width) return;
    let page = Math.round(e.nativeEvent.contentOffset.x / width);
    if (n > 1) {
      if (page === 0) {
        page = n;
        scrollRef.current?.scrollTo({ x: n * width, animated: false });
      } else if (page === n + 1) {
        page = 1;
        scrollRef.current?.scrollTo({ x: width, animated: false });
      }
      setIndex(page - 1);
    }
  };

  return (
    <View style={[{ overflow: "hidden" }, style]}>
      <ScrollView
        ref={scrollRef}
        onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onContentSizeChange={onContentSizeChange}
        onMomentumScrollEnd={onMomentumScrollEnd}
        style={{ flex: 1 }}
      >
        {width > 0 &&
          pages.map((page, i) => (
            <View key={i} style={{ width }}>
              {page}
            </View>
          ))}
      </ScrollView>

      {n > 1 && (
        <View
          style={{ position: "absolute", bottom: 6, left: 0, right: 0, flexDirection: "row", justifyContent: "center", gap: 4 }}
          pointerEvents="none"
        >
          {cards.map((_, i) => (
            <View
              key={i}
              style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: i === index ? activeDotColor : dotColor }}
            />
          ))}
        </View>
      )}
    </View>
  );
}
