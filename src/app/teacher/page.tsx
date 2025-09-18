'use client';

import { usePortfolioStore } from '@/store/portfolioStore';
import Link from 'next/link';
import { useState } from 'react';

type SortKey = 'name' | 'gpa';
type SortOrder = 'asc' | 'desc';

export default function TeacherPage() {
  const portfolios = usePortfolioStore((state) => state.portfolios);
  
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  const sortedPortfolios = [...portfolios].sort((a, b) => {
    if (sortKey === 'name') {
      if (a.name < b.name) return sortOrder === 'asc' ? -1 : 1;
      if (a.name > b.name) return sortOrder === 'asc' ? 1 : -1;
    }
    if (sortKey === 'gpa') {
      return sortOrder === 'asc' ? a.gpa - b.gpa : b.gpa - a.gpa;
    }
    return 0;
  });

  return (
    <main style={{ padding: '20px', backgroundColor: '#bfdbff', minHeight: '100vh', color: '#333' }}>
      <div style={{ backgroundColor: '#f5f1ee', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem', textAlign: 'center', color: '#f87154' }}>รายชื่อนักเรียน (สำหรับอาจารย์)</h1>
        <Link href="/" style={{ color: '#f87154', textDecoration: 'underline' }}>กลับหน้า Form</Link>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
          <thead>
            <tr style={{ backgroundColor: '#c2e7b1' }}>
              <th onClick={() => handleSort('name')} style={{ cursor: 'pointer', border: '1px solid #bfdbff', padding: '12px', textAlign: 'left' }}>
                ชื่อ-นามสกุล {sortKey === 'name' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
              </th>
              <th onClick={() => handleSort('gpa')} style={{ cursor: 'pointer', border: '1px solid #bfdbff', padding: '12px', textAlign: 'left' }}>
                GPA {sortKey === 'gpa' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
              </th>
              <th style={{ border: '1px solid #bfdbff', padding: '12px', textAlign: 'left' }}>ดูรายละเอียด</th>
            </tr>
          </thead>
          <tbody>
            {sortedPortfolios.length > 0 ? (
              sortedPortfolios.map((student, index) => (
                <tr key={student.id} style={{ backgroundColor: index % 2 === 0 ? '#f5f1ee' : '#e0e0e0' }}>
                  <td style={{ border: '1px solid #bfdbff', padding: '8px' }}>{student.name}</td>
                  <td style={{ border: '1px solid #bfdbff', padding: '8px' }}>{student.gpa}</td>
                  <td style={{ border: '1px solid #bfdbff', padding: '8px' }}>
                    <Link href={`/teacher/${student.id}`} style={{ color: '#f87154', textDecoration: 'underline' }}>ดูรายละเอียด</Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} style={{ textAlign: 'center', padding: '20px', color: '#f87154' }}>
                  ยังไม่มีข้อมูลนักเรียน
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}