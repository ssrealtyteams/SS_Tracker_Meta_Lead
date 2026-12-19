import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'BUNNY TOYS | Staff Attendance Portal',
  description: 'BUNNY TOYS Smart Photo & Selfie Attendance System',
};

export default function AttendanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
