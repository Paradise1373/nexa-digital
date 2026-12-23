import sharp from 'sharp'
import path from 'node:path'
import { stat } from 'node:fs/promises'

const images = [
  'NEXA Digital Neon Headquarters at Night.png',
  'services-web-design.png',
  'services-web-development.png',
  'services-brand-identity.png',
]

const imagesDir = path.resolve('public/images')

async function convertImages() {
  for (const filename of images) {
    const inputPath = path.join(imagesDir, filename)
    const outputPath = path.join(
      imagesDir,
      filename.replace(/\.png$/i, '.webp'),
    )

    const original = await stat(inputPath)

    const converted = await sharp(inputPath)
      .webp({ quality: 82, effort: 6 })
      .toFile(outputPath)

    const reduction = (1 - converted.size / original.size) * 100

    console.log(
      `${filename}: ${(original.size / 1024 / 1024).toFixed(2)} MB → ` +
        `${(converted.size / 1024 / 1024).toFixed(2)} MB ` +
        `(${reduction.toFixed(1)}% کاهش حجم)`,
    )
  }
}

convertImages().catch((error) => {
  console.error('Image conversion failed:', error)
  process.exitCode = 1
})
