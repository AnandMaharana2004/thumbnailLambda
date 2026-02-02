import path from "node:path"
import pdf from "pdf-poppler"
import sharp from "sharp"

export async function convertPDFIntoThumbnail(
    filePath: string,
    resize: [number, number] = [300, 300]
): Promise<string> {

    const outputDir = path.dirname(filePath)
    const baseName = path.basename(filePath, path.extname(filePath))

    const opts = {
        format: "webp" as const,
        out_dir: outputDir,
        out_prefix: baseName,
        page: 1
    }

    await pdf.convert(filePath, opts)

    const rawOutputPath = path.join(outputDir, `${baseName}-1.webp`)
    const resizedOutputPath = path.join(outputDir, `${baseName}-thumb.webp`)

    await sharp(rawOutputPath)
        .resize(resize[0], resize[1], { fit: "cover" })
        .webp({ quality: 80 })
        .toFile(resizedOutputPath)

    return resizedOutputPath
}
