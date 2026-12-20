import "dotenv/config"
import { PrismaClient } from "../src/generated/prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import { Pool } from "pg"

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

const documentTypes = [
  "BRD",
  "PRD",
  "TSD",
  "Laporan",
  "Release/Deployment",
  "Testing",
  "Berita Acara",
]

async function main() {
  for (const name of documentTypes) {
    await prisma.documentType.upsert({
      where: { name },
      update: {},
      create: { name },
    })
  }

  console.log("Document types seeded successfully!")
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
    await pool.end()
  })
