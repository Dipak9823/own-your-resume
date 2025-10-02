// paginateByHeight.ts
import { createRoot } from 'react-dom/client';
import React from 'react';

interface PaginateOptions {
  elements: JSX.Element[];
  maxHeight?: number;
  containerWidth?: number;
  pageGap?: number;
}

export const paginateSections = async ({
  elements,
  maxHeight = 900,
  containerWidth = 900,
  pageGap = 24,
}: PaginateOptions): Promise<JSX.Element[][]> => {
  const hiddenWrapper = document.createElement('div');
  hiddenWrapper.style.position = 'absolute';
  hiddenWrapper.style.top = '-9999px';
  hiddenWrapper.style.left = '-9999px';
  hiddenWrapper.style.width = `${containerWidth}px`;
  hiddenWrapper.style.visibility = 'hidden';
  hiddenWrapper.style.zIndex = '-1';
  hiddenWrapper.style.padding = '0';
  hiddenWrapper.style.margin = '0';
  document.body.appendChild(hiddenWrapper);

  const pages: JSX.Element[][] = [];
  let currentPage: JSX.Element[] = [];

  const tempContainer = document.createElement('div');
  hiddenWrapper.appendChild(tempContainer);
  const tempRoot = createRoot(tempContainer);

  for (let i = 0; i < elements.length; i++) {
    currentPage.push(elements[i]);

    tempRoot.render(<>{currentPage}</>);
    await new Promise((resolve) => setTimeout(resolve, 30));

    const height = tempContainer.scrollHeight;

    if (height > maxHeight) {
      currentPage.pop();
      if (currentPage.length > 0) {
        pages.push([...currentPage]);
      }
      currentPage = [elements[i]];
    }
  }

  if (currentPage.length > 0) {
    pages.push([...currentPage]);
  }

  document.body.removeChild(hiddenWrapper);

  return pages;
};
