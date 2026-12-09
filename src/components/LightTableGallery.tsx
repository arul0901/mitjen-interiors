import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import "../styles/LightTableGallery.css";

export interface LightTableItem {
  id: string;
  url: string;
  title: string;
  category: string;
  description: string;
}

interface LightTableGalleryProps {
  items: LightTableItem[];
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 820px)").matches : false,
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 820px)");
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return isMobile;
}

export default function LightTableGallery({ items }: LightTableGalleryProps) {
  const isMobile = useIsMobile();
  const [selectedId, setSelectedId] = useState<string | null>(() =>
    !isMobile && items.length > 0 ? items[0].id : null,
  );

  // Crossfade state: keep current image visible until next is ready
  const [displayedItem, setDisplayedItem] = useState<LightTableItem | null>(() =>
    !isMobile && items.length > 0 ? items[0] : null,
  );
  const [isFading, setIsFading] = useState(false);

  const thumbRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const sheetRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const handleTouchStartY = useRef<number | null>(null);
  const latestRequestId = useRef<string | null>(null);
  const prevItemsRef = useRef(items);

  // Sync selection when items (category) or viewport changes
  useEffect(() => {
    const itemsChanged = prevItemsRef.current !== items;
    prevItemsRef.current = items;

    if (items.length === 0) {
      setSelectedId(null);
      setDisplayedItem(null);
      return;
    }
    if (isMobile && itemsChanged) {
      setSelectedId(null);
      setDisplayedItem(null);
      return;
    }
    const stillExists = selectedId ? items.some((item) => item.id === selectedId) : false;
    if (!stillExists) {
      setSelectedId(isMobile ? null : items[0].id);
    }
  }, [items, isMobile, selectedId]);

  const selectedIndex = useMemo(
    () => (selectedId ? items.findIndex((item) => item.id === selectedId) : -1),
    [items, selectedId],
  );

  const selectedItem = selectedIndex >= 0 ? items[selectedIndex] : null;

  // Preload & crossfade when selectedItem changes
  useEffect(() => {
    if (!selectedItem) {
      setDisplayedItem(null);
      setIsFading(false);
      return;
    }
    if (displayedItem?.id === selectedItem.id) return;

    latestRequestId.current = selectedItem.id;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!displayedItem || prefersReduced) {
      setDisplayedItem(selectedItem);
      setIsFading(false);
      return;
    }

    setIsFading(true);
    const img = new Image();
    img.src = selectedItem.url;

    const finish = () => {
      if (latestRequestId.current !== selectedItem.id) return;
      setDisplayedItem(selectedItem);
      setIsFading(false);
    };

    if (img.complete) {
      const t = window.setTimeout(finish, 90);
      return () => window.clearTimeout(t);
    }

    img.onload = finish;
    img.onerror = finish;
    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [selectedItem, displayedItem]);

  const handleSelect = useCallback(
    (id: string) => {
      setSelectedId(id);
      if (!isMobile) {
        thumbRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    },
    [isMobile],
  );

  const handleClose = useCallback(() => {
    const prevId = selectedId;
    setSelectedId(null);
    if (isMobile && prevId) {
      window.requestAnimationFrame(() => {
        thumbRefs.current[prevId]?.focus({ preventScroll: true });
      });
    }
  }, [isMobile, selectedId]);

  const handlePrev = useCallback(() => {
    if (selectedIndex > 0) {
      handleSelect(items[selectedIndex - 1].id);
    }
  }, [selectedIndex, items, handleSelect]);

  const handleNext = useCallback(() => {
    if (selectedIndex >= 0 && selectedIndex < items.length - 1) {
      handleSelect(items[selectedIndex + 1].id);
    }
  }, [selectedIndex, items, handleSelect]);

  // If opening the mobile sheet covers the selected thumbnail, scroll only the minimum distance needed
  useEffect(() => {
    if (!isMobile || !selectedId) return;
    const raf = window.requestAnimationFrame(() => {
      const thumb = thumbRefs.current[selectedId];
      const sheet = sheetRef.current;
      if (!thumb || !sheet) return;
      const thumbRect = thumb.getBoundingClientRect();
      const sheetTop = sheet.getBoundingClientRect().top;
      const clearance = 12;
      if (thumbRect.bottom > sheetTop - clearance) {
        const delta = thumbRect.bottom - (sheetTop - clearance);
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollBy({
          top: delta,
          behavior: prefersReduced ? "auto" : "smooth",
        });
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [isMobile, selectedId]);

  // Keyboard navigation while gallery has focus
  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (!selectedId) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "Escape") {
      e.preventDefault();
      handleClose();
    }
  };

  // Horizontal swipe on preview
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  // Handle downward swipe dismissal from drag handle only
  const onHandleTouchStart = (e: React.TouchEvent) => {
    handleTouchStartY.current = e.touches[0].clientY;
  };

  const onHandleTouchEnd = (e: React.TouchEvent) => {
    if (handleTouchStartY.current === null) return;
    const dy = e.changedTouches[0].clientY - handleTouchStartY.current;
    handleTouchStartY.current = null;
    if (dy >= 48) {
      handleClose();
    }
  };

  if (items.length === 0) {
    return (
      <section className="lt-root" aria-label="Light Table Gallery">
        <p className="lt-empty">No photographs found in this category.</p>
      </section>
    );
  }

  const counterText =
    selectedIndex >= 0
      ? `${String(selectedIndex + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`
      : "";

  const renderPreviewContent = (item: LightTableItem) => (
    <>
      <div
        className="lt-preview-frame"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <button
          type="button"
          className="lt-close-btn"
          aria-label="Close photograph preview"
          onClick={handleClose}
        >
          <X size={20} strokeWidth={1.75} />
        </button>
        <img
          src={item.url}
          alt={`${item.title} — ${item.description}`}
          className={`lt-preview-img${isFading ? " lt-preview-img--fading" : ""}`}
        />
      </div>
      <div className="lt-controls">
        <button
          type="button"
          className="lt-nav-btn"
          aria-label="Previous photograph"
          onClick={handlePrev}
          disabled={selectedIndex <= 0}
        >
          <ArrowLeft size={18} strokeWidth={1.75} />
        </button>
        <span className="lt-counter" aria-live="polite">
          {counterText}
        </span>
        <button
          type="button"
          className="lt-nav-btn"
          aria-label="Next photograph"
          onClick={handleNext}
          disabled={selectedIndex >= items.length - 1}
        >
          <ArrowRight size={18} strokeWidth={1.75} />
        </button>
      </div>
    </>
  );

  const isCollapsed = !isMobile && !selectedItem;
  const isMobileSheetOpen = isMobile && Boolean(displayedItem);

  return (
    <section
      className={`lt-root${isMobileSheetOpen ? " lt-root--sheet-open" : ""}`}
      aria-label="Light Table Gallery"
      onKeyDown={handleKeyDown}
    >
      <div className={`lt-layout${isCollapsed ? " lt-layout--collapsed" : ""}`}>
        <div className="lt-sheet-col">
          <div className="lt-grid">
            {items.map((item) => {
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    thumbRefs.current[item.id] = el;
                  }}
                  type="button"
                  className="lt-thumb-btn"
                  aria-pressed={isSelected}
                  aria-label={`${item.title} (${item.category}) — ${item.description}`}
                  onClick={() => handleSelect(item.id)}
                >
                  <img
                    src={item.url}
                    alt={`${item.title} — ${item.description}`}
                    className="lt-thumb-img"
                    loading="lazy"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {!isMobile && displayedItem && (
          <aside
            className="lt-preview-col"
            aria-label={`Preview: ${displayedItem.title}`}
          >
            {renderPreviewContent(displayedItem)}
          </aside>
        )}
      </div>

      {isMobile && displayedItem && (
        <aside
          ref={sheetRef}
          className="lt-bottom-sheet"
          aria-label={`Preview: ${displayedItem.title}`}
        >
          <div
            className="lt-sheet-handle-area"
            onTouchStart={onHandleTouchStart}
            onTouchEnd={onHandleTouchEnd}
            aria-hidden="true"
          >
            <span className="lt-sheet-handle" />
          </div>
          {renderPreviewContent(displayedItem)}
        </aside>
      )}
    </section>
  );
}
