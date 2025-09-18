'use client';

import { usePortfolioStore } from '@/store/portfolioStore';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function StudentDetailPage() {
  const { id } = useParams();
  const portfolios = usePortfolioStore((state) => state.portfolios);
  
  const student = portfolios.find(p => p.id === id);

  if (!student) {
    return (
      <main style={{ padding: '20px' }}>
        <p>ไม่พบข้อมูลนักเรียน</p>
        <Link href="/teacher">กลับหน้าอาจารย์</Link>
      </main>
    );
  }

  return (
    <main style={{ padding: '20px', backgroundColor: '#bfdbff', minHeight: '100vh', color: '#333' }}>
      <div style={{ backgroundColor: '#f5f1ee', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem', textAlign: 'center', color: '#f87154' }}>รายละเอียดของ {student.name}</h1>
        <Link href="/teacher" style={{ color: '#f87154', textDecoration: 'underline' }}>กลับหน้าอาจารย์</Link>
        <div style={{ marginTop: '20px' }}>
          <p><strong>ชื่อ-นามสกุล:</strong> {student.name}</p>
          <p><strong>ที่อยู่:</strong> {student.address}</p>
          <p><strong>หมายเลขโทรศัพท์:</strong> {student.phone}</p>
          <p><strong>โรงเรียน:</strong> {student.school}</p>
          <p><strong>GPA:</strong> {student.gpa}</p>
          <p><strong>ความสามารถพิเศษ:</strong> {student.skills}</p>
          <p><strong>เหตุผลในการสมัคร:</strong> {student.reason}</p>
          <p><strong>สาขาที่เลือก:</strong> {student.major}</p>
          <p><strong>มหาวิทยาลัย:</strong> {student.university}</p>
        </div>

        {student.images && student.images.length > 0 && (
            <div style={{ marginTop: '20px' }}>
                <h3>รูปภาพกิจกรรม/ผลงาน</h3>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {student.images.map((image, index) => (
                        <img 
                            key={index} 
                            src={image} 
                            alt={`Student portfolio image ${index + 1}`} 
                            style={{ maxWidth: '200px', height: 'auto', border: '1px solid #c2e7b1', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)' }} 
                        />
                    ))}
                </div>
            </div>
        )}
      </div>
    </main>
  );
}