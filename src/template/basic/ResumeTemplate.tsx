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
};

export const ResumeTemplate: React.FC<Props> = ({ children }) => {
  const [pageOffsets, setPageOffsets] = useState<number[]>([]);
  const rafRef = useRef<number | null>(null);

  // stable children identity
  const childrenArray = useMemo(
    () => React.Children.toArray(children),
    [children],
  );

  const scheduleMeasure = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      setPageOffsets([]);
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
