export default function DashboardLayout({
  children,
  notifications,
  widgets,
}: {
  children: React.ReactNode;
  notifications: React.ReactNode;
  widgets: React.ReactNode;
}) {
  return (
    <div>
      {children}
      {notifications}
      {widgets}
    </div>
  );
}
