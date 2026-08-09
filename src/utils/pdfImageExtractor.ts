import * as pdfjsLib from 'pdfjs-dist';

// Configure worker URL from cdnjs matching pdfjs version
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

export interface ExtractedPdfImage {
  pageNumber: number;
  dataUrl: string;
  width: number;
  height: number;
  type: 'embedded' | 'page_render';
}

/**
 * Fast & optimized PDF image extraction with a 6-second max timeout guard.
 */
export async function extractAllImagesFromPdfBuffer(
  arrayBuffer: ArrayBuffer
): Promise<ExtractedPdfImage[]> {
  // 6-second safety timeout so image extraction never hangs the UI
  const timeoutPromise = new Promise<ExtractedPdfImage[]>((resolve) => {
    setTimeout(() => resolve([]), 6000);
  });

  const extractionWork = (async (): Promise<ExtractedPdfImage[]> => {
    const extractedImages: ExtractedPdfImage[] = [];

    try {
      const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer, verbosity: 0 });
      const pdf = await loadingTask.promise;

      // Cap page scanning to max 8 pages to guarantee fast processing
      const maxPages = Math.min(pdf.numPages, 8);

      for (let pageNum = 1; pageNum <= maxPages; pageNum++) {
        // Stop early if we already found 6 embedded images
        if (extractedImages.filter((i) => i.type === 'embedded').length >= 6) {
          break;
        }

        const page = await pdf.getPage(pageNum);
        let foundEmbedded = false;

        // 1. Extract embedded XObject images
        try {
          const operatorList = await page.getOperatorList();

          for (let j = 0; j < operatorList.fnArray.length; j++) {
            const fn = operatorList.fnArray[j];
            if (
              fn === pdfjsLib.OPS.paintImageXObject ||
              fn === pdfjsLib.OPS.paintInlineImageXObject ||
              fn === pdfjsLib.OPS.paintImageXObjectRepeat
            ) {
              const imgName = operatorList.argsArray[j][0];
              const imgObj = await new Promise<any>((resolve) => {
                const timeout = setTimeout(() => resolve(null), 800);
                page.objs.get(imgName, (obj: any) => {
                  clearTimeout(timeout);
                  resolve(obj);
                });
              });

              if (imgObj && imgObj.data && imgObj.width > 30 && imgObj.height > 30) {
                const canvas = document.createElement('canvas');
                // Cap canvas dimensions for fast base64 conversion
                const w = Math.min(imgObj.width, 600);
                const h = Math.min(imgObj.height, 600);
                canvas.width = w;
                canvas.height = h;
                const ctx = canvas.getContext('2d');

                if (ctx) {
                  const imgData = ctx.createImageData(imgObj.width, imgObj.height);
                  const dataLen = imgObj.data.length;
                  const totalPixels = imgObj.width * imgObj.height;

                  if (dataLen === totalPixels * 4) {
                    imgData.data.set(imgObj.data);
                  } else if (dataLen === totalPixels * 3) {
                    for (let k = 0, l = 0; k < dataLen; k += 3, l += 4) {
                      imgData.data[l] = imgObj.data[k];
                      imgData.data[l + 1] = imgObj.data[k + 1];
                      imgData.data[l + 2] = imgObj.data[k + 2];
                      imgData.data[l + 3] = 255;
                    }
                  } else if (dataLen === totalPixels) {
                    for (let k = 0, l = 0; k < dataLen; k++, l += 4) {
                      const val = imgObj.data[k];
                      imgData.data[l] = val;
                      imgData.data[l + 1] = val;
                      imgData.data[l + 2] = val;
                      imgData.data[l + 3] = 255;
                    }
                  }

                  // Draw downscaled to canvas
                  const tempCanvas = document.createElement('canvas');
                  tempCanvas.width = imgObj.width;
                  tempCanvas.height = imgObj.height;
                  const tempCtx = tempCanvas.getContext('2d');
                  if (tempCtx) {
                    tempCtx.putImageData(imgData, 0, 0);
                    ctx.drawImage(tempCanvas, 0, 0, w, h);
                  }

                  const dataUrl = canvas.toDataURL('image/jpeg', 0.85);

                  extractedImages.push({
                    pageNumber: pageNum,
                    dataUrl,
                    width: w,
                    height: h,
                    type: 'embedded',
                  });
                  foundEmbedded = true;
                }
              }
            }
          }
        } catch (err) {
          console.warn(`Error extracting embedded images on page ${pageNum}:`, err);
        }

        // 2. Fast page canvas render only if no embedded image was found on first 2 pages
        if (!foundEmbedded && pageNum <= 2 && extractedImages.length === 0) {
          try {
            const viewport = page.getViewport({ scale: 0.8 });
            const canvas = document.createElement('canvas');
            canvas.width = viewport.width;
            canvas.height = viewport.height;
            const ctx = canvas.getContext('2d');

            if (ctx) {
              await page.render({ canvasContext: ctx, viewport, canvas } as any).promise;
              const pageDataUrl = canvas.toDataURL('image/jpeg', 0.75);

              extractedImages.push({
                pageNumber: pageNum,
                dataUrl: pageDataUrl,
                width: Math.round(viewport.width),
                height: Math.round(viewport.height),
                type: 'page_render',
              });
            }
          } catch (err) {
            console.warn(`Error rendering page snapshot ${pageNum}:`, err);
          }
        }
      }
    } catch (err) {
      console.error('Fast PDF image extraction error:', err);
    }

    return extractedImages;
  })();

  return Promise.race([extractionWork, timeoutPromise]);
}

