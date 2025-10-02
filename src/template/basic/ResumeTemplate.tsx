import React, {
    useRef,
    useState,
    useLayoutEffect,
    useEffect,
    useMemo,
    CSSProperties,
  } from "react";
  
  const PAGE_HEIGHT = 900; // total page container height (including padding)
  const PAGE_PADDING_FALLBACK = 20; // fallback padding if computed style can't be read
  
  type PageBlock = React.ReactNode[];
  
  /** compute occupied height (bounding height + margins) */
  function occupiedHeight(el: HTMLElement) {
    const rectH = el.getBoundingClientRect().height;
    const style = getComputedStyle(el);
    const mt = parseFloat(style.marginTop || "0");
    const mb = parseFloat(style.marginBottom || "0");
    return rectH + mt + mb;
  }
  
  /** Detect potential layout issues in a node (absolute positioned children etc) */
  function detectLayoutProblems(root: HTMLElement) {
    const problems: string[] = [];
    Array.from(root.querySelectorAll<HTMLElement>("*")).forEach((el) => {
      const st = getComputedStyle(el);
      if (st.position === "absolute" || st.position === "fixed") {
        problems.push(
          `element with absolute/fixed positioning: ${el.tagName}.${el.className || "(no-class)"}`
        );
      }
      if (st.transform && st.transform !== "none") {
        problems.push(
          `element with transform: ${el.tagName}.${el.className || "(no-class)"}`
        );
      }
    });
    return problems;
  }
  
  /** paginate using inner page height (page height minus padding) */
  function paginate(heights: number[], childrenArray: React.ReactNode[], innerPageHeight: number): PageBlock[] {
    const pages: PageBlock[] = [];
    let current: PageBlock = [];
    let currentHeight = 0;
  
    for (let i = 0; i < heights.length; i++) {
      const h = heights[i];
  
      if (h > innerPageHeight) {
        // block too large for a single page — place it alone
        if (current.length) {
          pages.push(current);
          current = [];
          currentHeight = 0;
        }
        pages.push([childrenArray[i]]);
        continue;
      }
  
      if (currentHeight + h <= innerPageHeight) {
        current.push(childrenArray[i]);
        currentHeight += h;
      } else {
        pages.push(current);
        current = [childrenArray[i]];
        currentHeight = h;
      }
    }
    if (current.length) pages.push(current);
    return pages;
  }
  
  /** Typed computed styles we store (numbers for paddings) */
  type ComputedStyleSnapshot = {
    width: string;
    boxSizing: string;
    paddingTop: number;
    paddingBottom: number;
    paddingLeft: number;
    paddingRight: number;
    fontFamily: string;
    fontSize: string;
    fontWeight: string;
    lineHeight: string;
  } | null;
  
  export const ResumeTemplate: React.FC<{ children: React.ReactNode; debug?: boolean }> = ({
    children,
    debug = false,
  }) => {
    // refs
    const visibleRootRef = useRef<HTMLDivElement | null>(null); // sample visible wrapper to read computed styles
    const measureRef = useRef<HTMLDivElement | null>(null);
  
    // pagination state
    const [pages, setPages] = useState<PageBlock[]>([]);
    const [tick, setTick] = useState(0);
  
    // stable children array
    const childrenArray = useMemo(() => React.Children.toArray(children), [children]);
  
    // computed styles snapshot (numbers for padding)
    const computedStylesRef = useRef<ComputedStyleSnapshot>(null);
  
    // 1) Read computed styles from visible wrapper so measurement mirrors rendering
    useLayoutEffect(() => {
      const visible = visibleRootRef.current;
      if (!visible) return;
  
      const cs = getComputedStyle(visible);
      computedStylesRef.current = {
        width: cs.width,
        boxSizing: cs.boxSizing,
        paddingTop: parseFloat(cs.paddingTop || `${PAGE_PADDING_FALLBACK}`),
        paddingBottom: parseFloat(cs.paddingBottom || `${PAGE_PADDING_FALLBACK}`),
        paddingLeft: parseFloat(cs.paddingLeft || "0"),
        paddingRight: parseFloat(cs.paddingRight || "0"),
        fontFamily: cs.fontFamily,
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
        lineHeight: cs.lineHeight,
      };
  
      // trigger measurement/pagination
      setTick((t) => t + 1);
    }, [childrenArray.length]);
  
    // 2) measure & paginate whenever tick or children change
    useLayoutEffect(() => {
      const measureRoot = measureRef.current;
      if (!measureRoot) return;
  
      const blocks = Array.from(measureRoot.children) as HTMLElement[];
  
      // detect layout problems
      const problems = detectLayoutProblems(measureRoot);
      if (problems.length) {
        console.warn("[ResumeTemplate] layout issues detected in measured content:", problems);
      }
  
      const heights = blocks.map((el) => occupiedHeight(el));
  
      // inner page height (visible area for content) = total page height minus vertical paddings
      const cs = computedStylesRef.current;
      const totalPadding =
        (cs?.paddingTop ?? PAGE_PADDING_FALLBACK) + (cs?.paddingBottom ?? PAGE_PADDING_FALLBACK);
      const innerPageHeight = PAGE_HEIGHT - totalPadding;
  
      if (debug) {
        console.group("[ResumeTemplate] debug measurement");
        console.log("computed styles:", cs);
        console.log("innerPageHeight:", innerPageHeight);
        console.log("measured heights:", heights);
        console.groupEnd();
      }
  
      const newPages = paginate(heights, childrenArray, innerPageHeight);
      setPages(newPages);
    }, [childrenArray, tick, debug]);
  
    // 3) Observe changes (resize, element resize)
    useEffect(() => {
      const measureRoot = measureRef.current;
      const visibleRoot = visibleRootRef.current;
      if (!measureRoot || !visibleRoot) return;
  
      let rafId: number | null = null;
      const bump = () => {
        if (rafId != null) return;
        rafId = requestAnimationFrame(() => {
          rafId = null;
          // re-read computed visible styles in case responsive layout changed
          const cs = getComputedStyle(visibleRoot);
          computedStylesRef.current = {
            width: cs.width,
            boxSizing: cs.boxSizing,
            paddingTop: parseFloat(cs.paddingTop || `${PAGE_PADDING_FALLBACK}`),
            paddingBottom: parseFloat(cs.paddingBottom || `${PAGE_PADDING_FALLBACK}`),
            paddingLeft: parseFloat(cs.paddingLeft || "0"),
            paddingRight: parseFloat(cs.paddingRight || "0"),
            fontFamily: cs.fontFamily,
            fontSize: cs.fontSize,
            fontWeight: cs.fontWeight,
            lineHeight: cs.lineHeight,
          };
          setTick((t) => t + 1);
        });
      };
  
      const ro = new ResizeObserver(bump);
      ro.observe(measureRoot);
      ro.observe(visibleRoot);
      Array.from(measureRoot.children).forEach((c) => ro.observe(c as Element));
      window.addEventListener("resize", bump);
  
      return () => {
        window.removeEventListener("resize", bump);
        ro.disconnect();
        if (rafId != null) cancelAnimationFrame(rafId);
      };
    }, [childrenArray.length]);
  
    // Helper: inline style for measuring container that mirrors computed styles
    const measureContainerStyle = (): CSSProperties => {
      const cs = computedStylesRef.current;
      if (!cs) {
        return {
          position: "absolute",
          left: debug ? 20 : -99999,
          top: debug ? 20 : 0,
          visibility: debug ? "visible" : "hidden",
          width: 800,
          boxSizing: "border-box",
          paddingTop: PAGE_PADDING_FALLBACK,
          paddingBottom: PAGE_PADDING_FALLBACK,
          overflow: "visible",
        };
      }
      return {
        position: "absolute",
        left: debug ? 20 : -99999,
        top: debug ? 20 : 0,
        visibility: debug ? "visible" : "hidden",
        width: cs.width,
        boxSizing: cs.boxSizing,
        paddingTop: cs.paddingTop,
        paddingBottom: cs.paddingBottom,
        paddingLeft: cs.paddingLeft,
        paddingRight: cs.paddingRight,
        fontFamily: cs.fontFamily,
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
        lineHeight: cs.lineHeight,
        overflow: "visible",
        background: debug ? "rgba(255,255,240,0.9)" : undefined,
        border: debug ? "1px dashed red" : undefined,
      } as CSSProperties;
    };
  
    // sample visible wrapper style used to read computed styles (you can replace this with your real page wrapper by passing its ref)
    const sampleVisibleStyle: CSSProperties = {
      width: "800px",
      height: PAGE_HEIGHT,
      boxSizing: "border-box",
      padding: PAGE_PADDING_FALLBACK,
      border: "1px solid transparent",
      margin: "12px auto",
      position: "relative",
      overflow: "hidden",
      background: "#fff",
    };
  
    return (
      <div>
        {/* Visible sample wrapper (used to read computed styles). If you already render a page elsewhere,
            you can replace this with a ref to that element instead of using this sample. */}
        <div ref={visibleRootRef} style={sampleVisibleStyle} aria-hidden>
          {childrenArray.length ? <div style={{ height: 1, opacity: 0 }} /> : null}
        </div>
  
        {/* Render paginated visible pages */}
        {pages.map((page, pageIndex) => (
          <div
            key={pageIndex}
            style={{
              width: computedStylesRef.current?.width ?? "800px",
              height: PAGE_HEIGHT,
              boxSizing: computedStylesRef.current?.boxSizing ?? "border-box",
              paddingTop: computedStylesRef.current?.paddingTop ?? PAGE_PADDING_FALLBACK,
              paddingBottom: computedStylesRef.current?.paddingBottom ?? PAGE_PADDING_FALLBACK,
              paddingLeft: computedStylesRef.current?.paddingLeft ?? 0,
              paddingRight: computedStylesRef.current?.paddingRight ?? 0,
              border: "1px solid #ddd",
              margin: "12px auto",
              position: "relative",
              overflow: "hidden",
              background: "#fff",
            } as React.CSSProperties}
          >
            {page.map((block, idx) => (
              <div
                key={idx}
                style={{
                  display: "block",
                  margin: 0, // measured margins are accounted for in occupiedHeight
                  paddingBottom: 12,
                }}
              >
                {block}
              </div>
            ))}
  
            <div style={{ position: "absolute", bottom: 10, right: 10, fontSize: 12 }}>
              Page {pageIndex + 1} of {pages.length}
            </div>
          </div>
        ))}
  
        {/* Measuring container — mirrors the real page styles exactly */}
        <div ref={measureRef} style={measureContainerStyle()}>
          {childrenArray.map((child, idx) => (
            <div key={idx} style={{ display: "block", margin: 0, paddingBottom: 12 }}>
              {child}
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  export default ResumeTemplate;
  