import ffmpeg from "fluent-ffmpeg"
import path from "node:path"
import sharp from "sharp"

export async function convertVideoIntoThumbnail(
    filePath: string,
    resize: [number, number] = [300, 300]
): Promise<string> {

    return new Promise((resolve, reject) => {

        const dir = path.dirname(filePath)
        const baseName = path.basename(filePath, path.extname(filePath))

        const rawThumbnailPath = path.join(dir, `${baseName}-frame.png`)
        const finalThumbnailPath = path.join(dir, `${baseName}-thumb.webp`)

        ffmpeg(filePath)
            .screenshots({
                timestamps: ["1"], // capture at 1 second
                filename: path.basename(rawThumbnailPath),
                folder: dir,
                size: `${resize[0]}x${resize[1]}`
            })
            .on("end", async () => {
                try {

                    // Convert to webp + optimize
                    await sharp(rawThumbnailPath)
                        .resize(resize[0], resize[1], { fit: "cover" })
                        .webp({ quality: 80 })
                        .toFile(finalThumbnailPath)

                    resolve(finalThumbnailPath)

                } catch (err) {
                    reject(err)
                }
            })
            .on("error", reject)

    })
}
