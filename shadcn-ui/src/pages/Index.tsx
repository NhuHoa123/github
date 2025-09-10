import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function Index() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50 p-6 text-center">
      <div className="space-y-8 max-w-md animate-in fade-in slide-in-from-bottom-8 duration-700">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          ShopBarber Management
        </h1>

        <p className="text-lg text-muted-foreground animate-in fade-in delay-300 duration-700">
          Hệ thống quản lý tiệm cắt tóc chuyên nghiệp
        </p>

        <div className="space-y-4">
          <Link to="/test-api">
            <Button className="w-full" size="lg">
              Test API Integration
            </Button>
          </Link>
          
          <p className="text-sm text-muted-foreground">
            Kiểm tra đồng bộ dữ liệu Frontend ↔ Backend ↔ SQL Server
          </p>
        </div>
      </div>
    </div>
  );
}