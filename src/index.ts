import axios from 'axios';
import fs from 'fs';
import { transformGraphData, RawData } from './transformer';

async function main() {
    try {
        const url = 'https://storage.googleapis.com/maoz-event/rawdata.txt';
        console.log('กำลังดึงข้อมูลจาก URL...');

        const response = await axios.get<RawData>(url);
        const rawData = response.data;
        console.log('ดึงข้อมูลสำเร็จ กำลังทำการ Transform...');

        const result = transformGraphData(rawData);

        console.log('ผลลัพธ์ที่ได้:');
        console.log(JSON.stringify(result, null, 2));

        fs.writeFileSync('output.json', JSON.stringify(result, null, 2));
        console.log('บันทึกผลที่ได้ลงไฟล์ output.json เรียบร้อย');

    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error);
    }
}

main();