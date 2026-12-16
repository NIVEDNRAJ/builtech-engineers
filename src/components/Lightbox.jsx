import { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { imageSet } from '../content/images.js';
import './Lightbox.css';

/**
 * Accessible full-screen image viewer.
 * Keyboard: ← → to navigate, Esc to close. Touch: swipe left / right.
 */
export default function Lightbox({ items, index, onClose, onIndex }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const touchX = useRef(null);
  const item = items[index];
  const count = items.length;

  const go = useCallback((delta) => onIndex((index + delta + count) % count), [index, count, onIndex]);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    document.body.classList.add('is-locked');
    closeRef.current?.focus();
    return () => {
      document.body.classList.remove('is-locked');
      previouslyFocused?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Tab') {
        // keep focus inside the dialog
        const focusables = dialogRef.current.querySelectorAll('button');
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, onClose]);

  // Preload neighbours for instant navigation
  useEffect(() => {
    [1, -1].forEach((d) => {
      const n = items[(index + d + count) % count];
      const img = new Image();
      img.src = imageSet(n.image).src;
    });
  }, [index, items, count]);

  if (!item) return null;
  const img = imageSet(item.image);

  return (
    <div
      ref={dialogRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title}, image ${index + 1} of ${count}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="lightbox__top">
        <span className="lightbox__count">
          {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>
        <button ref={closeRef} type="button" className="lightbox__btn" onClick={onClose} aria-label="Close gallery">
          <X size={26} />
        </button>
      </div>

      <figure className="lightbox__figure" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <img
          key={item.image}
          className="lightbox__img"
          src={img.src}
          srcSet={img.srcSet}
          sizes="92vw"
          width={img.width}
          height={img.height}
          alt={item.title}
        />
        <figcaption className="lightbox__caption">
          <span className="lightbox__status">{item.status}</span>
          {item.title}
        </figcaption>
      </figure>

      {count > 1 && (
        <>
          <button type="button" className="lightbox__btn lightbox__nav lightbox__nav--prev" onClick={() => go(-1)} aria-label="Previous image">
            <ChevronLeft size={30} />
          </button>
          <button type="button" className="lightbox__btn lightbox__nav lightbox__nav--next" onClick={() => go(1)} aria-label="Next image">
            <ChevronRight size={30} />
          </button>
        </>
      )}
    </div>
  );
}
