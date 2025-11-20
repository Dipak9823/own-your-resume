import React, {
  useRef,
  useState,
  useLayoutEffect,
  useEffect,
  useMemo,
} from "react";

const PAGE_HEIGHT = 900; // px
const PAGE_WIDTH = 780; // px (set to match your editor width)

type Props = {
  children: React.ReactNode;
  sourceRef: React.RefObject<HTMLDivElement>;
};

export const ResumeTemplate: React.FC<Props> = ({ children, sourceRef }) => {
  const [pageOffsets, setPageOffsets] = useState<number[]>([]);
  const rafRef = useRef<number | null>(null);

  // stable children identity
  const childrenArray = useMemo(
    () => React.Children.toArray(children),
    [children]
  );

  // compute page offsets
  const measureFromSource = () => {
    const src = sourceRef.current;
    if (!src) return [];

    const fullHeight = Math.ceil(
      src.scrollHeight || src.getBoundingClientRect().height
    );

    const pages = Math.max(1, Math.ceil(fullHeight / PAGE_HEIGHT));
    return Array.from({ length: pages }, (_, i) => i * PAGE_HEIGHT);
  };

  const scheduleMeasure = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const offs = measureFromSource();
      setPageOffsets((prev) => {
        if (
          prev.length === offs.length &&
          prev.every((v, i) => v === offs[i])
        ) {
          return prev; // no change
        }
        return offs;
      });
      rafRef.current = null;
    });
  };

  // initial + delayed re-measure (for fonts/images)
  useLayoutEffect(() => {
    scheduleMeasure();
    const t1 = setTimeout(scheduleMeasure, 80);
    const t2 = setTimeout(scheduleMeasure, 300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [childrenArray]);

  // resize observer
  useEffect(() => {
    const onResize = () => scheduleMeasure();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // mutation observer to catch typing inside DivInput (contentEditable)
  useEffect(() => {
    const src = sourceRef.current;
    if (!src) return;

    scheduleMeasure(); // measure once immediately

    const mo = new MutationObserver(() => scheduleMeasure());
    mo.observe(src, {
      subtree: true,
      childList: true,
      characterData: true,
    });

    return () => mo.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sourceRef.current]);

  return (
    <div>
      {pageOffsets.map((offset, pageIndex) => (
        <div
          key={pageIndex}
          style={{
            width: PAGE_WIDTH,
            height: PAGE_HEIGHT,
            boxSizing: "border-box",
            border: "1px solid #ddd",
            margin: "10px auto",
            padding: 20,
            overflow: "hidden",
            position: "relative",
            background: "white",
            pageBreakAfter: "always",
          }}
        >
          {/* translated content */}
          <div
            style={{
              transform: `translateY(-${offset}px)`,
              transformOrigin: "top left",
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              pointerEvents: "none", // disable editing in preview
              userSelect: "none",
            }}
            aria-hidden
          >
            {childrenArray}
          </div>

          {/* page footer */}
          <div
            style={{
              position: "absolute",
              bottom: 10,
              right: 10,
              fontSize: 12,
              pointerEvents: "auto",
            }}
          >
            Page {pageIndex + 1} of {pageOffsets.length}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ResumeTemplate;
