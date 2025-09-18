'use client';

import { useForm } from 'react-hook-form';
import { usePortfolioStore, Portfolio } from '@/store/portfolioStore';
import { useRouter } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid';

type FormData = Omit<Portfolio, 'id' | 'images'> & {
    images?: FileList;
};

export default function PortfolioForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
  const addPortfolio = usePortfolioStore((state) => state.addPortfolio);
  const router = useRouter();

  const onSubmit = async (data: FormData) => {
    const base64Images = data.images
      ? await Promise.all(
          Array.from(data.images).map((file) => {
            return new Promise<string>((resolve) => {
              const reader = new FileReader();
              reader.onloadend = () => {
                resolve(reader.result as string);
              };
              reader.readAsDataURL(file);
            });
          })
        )
      : [];

    addPortfolio({
      name: data.name,
      address: data.address || '',
      phone: data.phone || '',
      school: data.school,
      gpa: data.gpa,
      skills: data.skills || '',
      reason: data.reason || '',
      major: data.major || '',
      university: data.university || '',
      images: base64Images,
    });

    alert('บันทึกข้อมูลสำเร็จ!');
    router.push('/teacher');
  };

  return (
    <main style={{ padding: '20px', backgroundColor: '#bfdbff', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ backgroundColor: '#f5f1ee', padding: '32px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', maxWidth: '600px', width: '100%' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem', textAlign: 'center', color: '#f87154' }}>เพิ่มข้อมูล Portfolio</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', color: '#4a5568', fontWeight: 'bold', marginBottom: '0.5rem' }}>ชื่อ-นามสกุล:</label>
            <input 
              {...register('name', { required: 'กรุณากรอกชื่อ' })} 
              placeholder="ชื่อ-นามสกุล" 
              style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.25rem', border: '1px solid #c2e7b1', boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)', color: '#333' }}
            />
            {errors.name && <p style={{ color: '#f87154', fontSize: '0.875rem', marginTop: '0.25rem' }}>{errors.name.message}</p>}
          </div>
          
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', color: '#4a5568', fontWeight: 'bold', marginBottom: '0.5rem' }}>ที่อยู่:</label>
            <input 
              {...register('address')} 
              placeholder="ที่อยู่" 
              style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.25rem', border: '1px solid #c2e7b1', boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)', color: '#333' }}
            />
          </div>
          
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', color: '#4a5568', fontWeight: 'bold', marginBottom: '0.5rem' }}>หมายเลขโทรศัพท์:</label>
            <input 
              {...register('phone')} 
              placeholder="หมายเลขโทรศัพท์" 
              style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.25rem', border: '1px solid #c2e7b1', boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)', color: '#333' }}
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', color: '#4a5568', fontWeight: 'bold', marginBottom: '0.5rem' }}>โรงเรียน:</label>
            <input 
              {...register('school', { required: 'กรุณากรอกชื่อโรงเรียน' })} 
              placeholder="โรงเรียน" 
              style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.25rem', border: '1px solid #c2e7b1', boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)', color: '#333' }}
            />
            {errors.school && <p style={{ color: '#f87154', fontSize: '0.875rem', marginTop: '0.25rem' }}>{errors.school.message}</p>}
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', color: '#4a5568', fontWeight: 'bold', marginBottom: '0.5rem' }}>GPA:</label>
            <input 
              type="number"
              step="0.01"
              {...register('gpa', { 
                required: 'กรุณากรอก GPA', 
                min: { value: 0, message: 'GPA ต้องไม่ติดลบ' },
                max: { value: 4.00, message: 'GPA ต้องไม่เกิน 4.00' }
              })} 
              placeholder="GPA" 
              style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.25rem', border: '1px solid #c2e7b1', boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)', color: '#333' }}
            />
            {errors.gpa && <p style={{ color: '#f87154', fontSize: '0.875rem', marginTop: '0.25rem' }}>{errors.gpa.message}</p>}
          </div>
          
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', color: '#4a5568', fontWeight: 'bold', marginBottom: '0.5rem' }}>สาขาที่เลือก:</label>
            <input 
              {...register('major')} 
              placeholder="สาขาที่เลือก" 
              style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.25rem', border: '1px solid #c2e7b1', boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)', color: '#333' }}
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', color: '#4a5568', fontWeight: 'bold', marginBottom: '0.5rem' }}>มหาวิทยาลัย:</label>
            <input 
              {...register('university')} 
              placeholder="มหาวิทยาลัย" 
              style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.25rem', border: '1px solid #c2e7b1', boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)', color: '#333' }}
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', color: '#4a5568', fontWeight: 'bold', marginBottom: '0.5rem' }}>ความสามารถพิเศษ:</label>
            <textarea
                {...register('skills')}
                placeholder="เช่น กีฬา, ดนตรี, การเขียนโค้ด"
                rows={4}
                style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.25rem', border: '1px solid #c2e7b1', boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)', color: '#333' }}
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', color: '#4a5568', fontWeight: 'bold', marginBottom: '0.5rem' }}>เหตุผลในการสมัคร:</label>
            <textarea
                {...register('reason')}
                placeholder="เช่น อยากเรียนรู้เพิ่มเติม, สนใจในสาขานี้"
                rows={4}
                style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.25rem', border: '1px solid #c2e7b1', boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)', color: '#333' }}
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', color: '#4a5568', fontWeight: 'bold', marginBottom: '0.5rem' }}>รูปภาพกิจกรรม/ผลงาน:</label>
            <input
              type="file"
              multiple 
              accept="image/*"
              {...register('images')}
              style={{ display: 'block', width: '100%', color: '#333' }}
            />
          </div>
          
          <button type="submit" style={{ width: '100%', backgroundColor: '#f87154', color: '#fff', padding: '0.75rem 1.25rem', borderRadius: '0.25rem', fontWeight: 'bold', cursor: 'pointer', transition: 'background-color 0.2s', border: 'none' }}>
            บันทึกข้อมูล
          </button>
        </form>
      </div>
    </main>
  );
}