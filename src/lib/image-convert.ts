export interface ConvertedWebpResult {
  file: File
  width: number
  height: number
  originalSize: number
  convertedSize: number
  format: 'image/webp'
}

export interface ConvertWebpOptions {
  maxDimension?: number
  quality?: number
}

function getWebpFileName(originalName: string): string {
  const stem = originalName.replace(/\.[^.]+$/, '').trim() || 'product-image'
  const cleanStem = stem
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return `${cleanStem || 'product-image'}.webp`
}

async function decodeImageSource(
  file: File
): Promise<{
  source: CanvasImageSource
  width: number
  height: number
  cleanup: () => void
}> {
  if (typeof createImageBitmap === 'function') {
    const bitmap = await createImageBitmap(file)
    return {
      source: bitmap,
      width: bitmap.width,
      height: bitmap.height,
      cleanup: () => {
        bitmap.close()
      },
    }
  }

  const objectUrl = URL.createObjectURL(file)
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image()
      element.onload = () => resolve(element)
      element.onerror = () => reject(new Error('Failed to decode selected image.'))
      element.src = objectUrl
    })
    return {
      source: img,
      width: img.naturalWidth || img.width,
      height: img.naturalHeight || img.height,
      cleanup: () => {
        URL.revokeObjectURL(objectUrl)
      },
    }
  } catch (error) {
    URL.revokeObjectURL(objectUrl)
    throw error
  }
}

function calculateTargetSize(
  width: number,
  height: number,
  maxDimension: number
): { width: number; height: number } {
  if (width <= 0 || height <= 0) {
    throw new Error('Selected image has invalid dimensions.')
  }
  const largest = Math.max(width, height)
  if (largest <= maxDimension) {
    return { width, height }
  }
  const scale = maxDimension / largest
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  }
}

export async function convertImageToWebp(
  file: File,
  options: ConvertWebpOptions = {}
): Promise<ConvertedWebpResult> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose a valid image file (PNG, JPEG, WebP, or AVIF).')
  }

  const maxDimension = options.maxDimension ?? 1200
  const quality = options.quality ?? 0.85

  const decoded = await decodeImageSource(file)
  try {
    const target = calculateTargetSize(
      decoded.width,
      decoded.height,
      maxDimension
    )

    const canvas = document.createElement('canvas')
    canvas.width = target.width
    canvas.height = target.height

    const ctx = canvas.getContext('2d')
    if (!ctx) {
      throw new Error('Canvas 2D context is unavailable in this browser.')
    }

    ctx.drawImage(decoded.source, 0, 0, target.width, target.height)

    const webpBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('Failed to encode image as WebP.'))
            return
          }
          resolve(blob)
        },
        'image/webp',
        quality
      )
    })

    if (webpBlob.type !== 'image/webp') {
      throw new Error('Browser does not support WebP image encoding.')
    }

    const webpFile = new File([webpBlob], getWebpFileName(file.name), {
      type: 'image/webp',
      lastModified: Date.now(),
    })

    return {
      file: webpFile,
      width: target.width,
      height: target.height,
      originalSize: file.size,
      convertedSize: webpFile.size,
      format: 'image/webp',
    }
  } finally {
    decoded.cleanup()
  }
}
