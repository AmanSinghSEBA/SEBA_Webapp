import { afterEach, describe, expect, it, vi } from 'vitest'
import { convertImageToWebp } from '@/lib/image-convert'

describe('convertImageToWebp', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('rejects non-image files', async () => {
    const textFile = new File(['hello'], 'notes.txt', { type: 'text/plain' })
    await expect(convertImageToWebp(textFile)).rejects.toThrow(
      'Please choose a valid image file'
    )
  })

  it('scales down large images and outputs an image/webp File', async () => {
    const closeSpy = vi.fn()
    vi.stubGlobal(
      'createImageBitmap',
      vi.fn().mockResolvedValue({
        width: 2400,
        height: 1800,
        close: closeSpy,
      })
    )

    const drawImageSpy = vi.fn()
    const fakeCanvas = {
      width: 0,
      height: 0,
      getContext: vi.fn().mockReturnValue({
        drawImage: drawImageSpy,
      }),
      toBlob: vi.fn(
        (
          cb: (blob: Blob | null) => void,
          type?: string
        ) => {
          cb(new Blob([new Uint8Array([82, 73, 70, 70])], { type }))
        }
      ),
    }

    const origCreateElement = document.createElement.bind(document)
    vi.spyOn(document, 'createElement').mockImplementation((tagName: string) => {
      if (tagName === 'canvas') {
        return fakeCanvas as unknown as HTMLCanvasElement
      }
      return origCreateElement(tagName)
    })

    const sourceFile = new File([new Uint8Array([1, 2, 3, 4])], 'Oud Bottle.JPG', {
      type: 'image/jpeg',
    })

    const result = await convertImageToWebp(sourceFile, {
      maxDimension: 1200,
      quality: 0.85,
    })

    expect(result.width).toBe(1200)
    expect(result.height).toBe(900)
    expect(result.format).toBe('image/webp')
    expect(result.file.type).toBe('image/webp')
    expect(result.file.name).toBe('oud-bottle.webp')
    expect(drawImageSpy).toHaveBeenCalledTimes(1)
    expect(closeSpy).toHaveBeenCalledTimes(1)
  })
})
