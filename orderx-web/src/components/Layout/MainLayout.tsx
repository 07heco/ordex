import { useState } from 'react';
import { Layout } from 'antd';
import Header from './Header';
import Footer from './Footer';
import Sidebar from './Sidebar';

const { Content } = Layout;

interface MainLayoutProps {
  children: React.ReactNode;
  showSidebar?: boolean;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children, showSidebar = false }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <Layout className="min-h-screen">
      <Header />
      <Layout className="mt-16">
        {showSidebar && (
          <Sidebar
            collapsed={sidebarCollapsed}
            onCollapse={setSidebarCollapsed}
          />
        )}
        <Layout className="flex flex-col">
          <Content
            className={`flex-1 bg-gray-50 p-4 md:p-6`}
          >
            <div
              className="max-w-7xl mx-auto"
            >
              {children}
            </div>
          </Content>
          <Footer />
        </Layout>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
