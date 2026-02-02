import sharp from "sharp"

export async function convertImageIntoThumbnail(
  filePath: string,
  resize: [number, number] = [300, 300]
): Promise<string> {

  const outputPath = filePath.replace(/\.[^/.]+$/, ".webp")

  await sharp(filePath)
    .resize(resize[0], resize[1], {
      fit: "cover",
      withoutEnlargement: true
    })
    .webp({
      quality: 80,
      effort: 4
    })
    .toFile(outputPath)

  return outputPath
}
