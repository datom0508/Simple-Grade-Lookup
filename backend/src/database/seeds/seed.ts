import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import * as fs from 'fs';
import * as path from 'path';
import csvParser from 'csv-parser';

const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });
const BATCH_SIZE = 10000;

async function main() {
  const results: any[] = [];
  const csvFilePath = path.join(__dirname, '../raw-data/diem_thi_thpt_2024.csv');
  let count = 0;

  console.log('Bắt đầu đọc file CSV...');

  return new Promise((resolve, reject) => {
    fs.createReadStream(csvFilePath)
      .pipe(csvParser())
      .on('data', (data) => {
        results.push({
          sbd: data.sbd,
          toan: data.toan ? parseFloat(data.toan) : null,
          ngu_van: data.ngu_van ? parseFloat(data.ngu_van) : null,
          ngoai_ngu: data.ngoai_ngu ? parseFloat(data.ngoai_ngu) : null,
          vat_li: data.vat_li ? parseFloat(data.vat_li) : null,
          hoa_hoc: data.hoa_hoc ? parseFloat(data.hoa_hoc) : null,
          sinh_hoc: data.sinh_hoc ? parseFloat(data.sinh_hoc) : null,
          lich_su: data.lich_su ? parseFloat(data.lich_su) : null,
          dia_li: data.dia_li ? parseFloat(data.dia_li) : null,
          gdcd: data.gdcd ? parseFloat(data.gdcd) : null,
          ma_ngoai_ngu: data.ma_ngoai_ngu || null,
        });
      })
      .on('end', async () => {
        console.log(`Đã đọc xong file. Đang insert dữ liệu vào database, tổng số bản ghi: ${results.length}`);
        try {
          for (let i = 0; i < results.length; i += BATCH_SIZE) {
            const batch = results.slice(i, i + BATCH_SIZE);
            await prisma.examScore.createMany({
              data: batch,
              skipDuplicates: true,
            });
            count += batch.length;
            console.log(`Đã insert ${count} / ${results.length} bản ghi...`);
          }
          console.log('Seed dữ liệu thành công!');
          resolve(true);
        } catch (error) {
          console.error('Lỗi khi insert dữ liệu:', error);
          reject(error);
        }
      })
      .on('error', (error) => {
        reject(error);
      });
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
