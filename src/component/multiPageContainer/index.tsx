import React, { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";
// import { Section } from "../../template/basic";

interface MultiPageContainerProps {
  sections: [];
  TemplateWrapper: React.FC<{ children: React.ReactNode }>;
  pageHeight?: number;
}
// const MultiPageContainer: React.FC<MultiPageContainerProps> = ({
//   sections,
//   TemplateWrapper,
//   pageHeight = 900,
// }) => {
    // const [pages, setPages] = useState<any[][]>([]);
    // const measureRef = useRef<HTMLDivElement>(null);
  
    // useEffect(() => {
    //   if (!measureRef.current) return;
  
    //   const children = Array.from(measureRef.current.children);
    //   const tempPages: any[][] = [];
    //   let currentPage: any[] = [];
    //   let currentHeight = 0;
  
    //   children.forEach((child, index) => {
    //     const height = (child as HTMLElement).offsetHeight;
    //     console.log(`Measured height of section ${index}:`, height);
    //     const component = sections[index].component;
  
    //     if (currentHeight + height > pageHeight) {
    //       if (currentPage.length) tempPages.push(currentPage);
    //       currentPage = [];
    //       currentHeight = 0;
    //     }
  
    //     currentPage.push(component);
    //     currentHeight += height;
    //   });
  
    //   if (currentPage.length) {
    //     tempPages.push(currentPage);
    //   }
  
    //   setPages(tempPages);
    // }, [sections, pageHeight]);
  
    // return (
    //   <>
    //     {/* Hidden container for measuring section heights */}
    //     <div
    //       ref={measureRef}
    //       style={{
    //         visibility: 'hidden',
    //         position: 'absolute',
    //         top: 0,
    //         left: 0,
    //         zIndex: -1,
    //         width: '900px',
    //         pointerEvents: 'none',
    //         padding: '0 16px',
    //         boxSizing: 'border-box',
    //       }}
    //     >
    //       {sections.map((section) => (
    //         <div key={section.id} style={{ marginBottom: '16px' }}>{section.component}</div>
    //       ))}
    //     </div>
  
    //     {/* Render paginated components */}
    //     <div className="editor">
    //       {pages.map((pageSections, i) => (
    //         <div key={i} style={{ margin: '40px auto' }}>
    //           <TemplateWrapper>
    //             {pageSections.map((Component, j) => (
    //               <React.Fragment key={j}>{Component}</React.Fragment>
    //             ))}
    //           </TemplateWrapper>
    //         </div>
    //       ))}
    //     </div>
    //   </>
    // );
// };

// export default MultiPageContainer;
