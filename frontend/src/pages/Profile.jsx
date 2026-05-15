import Header from '../components/Header';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();
  
  return (
    <>
      <Header />
      <div className="pt-32 pb-20 container mx-auto px-6 max-w-4xl min-h-[70vh]">
        <h1 className="text-4xl font-serif font-bold text-gray-900 mb-8">Hồ sơ cá nhân</h1>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-gray-600 mb-4">Xin chào, <strong className="text-gray-900">{user?.full_name}</strong>!</p>
          <p className="text-gray-500 font-light">Đây là trang bảo mật (Protected Route). Chỉ người dùng đã đăng nhập mới có thể truy cập được trang này.</p>
          <div className="mt-8 p-4 bg-[#fdfbf7] rounded-xl border border-[#f3f0ea]">
            <p className="text-sm font-mono text-gray-600 break-all">
              <span className="font-bold">Email:</span> {user?.email}
            </p>
            <p className="text-sm font-mono text-gray-600 mt-2 break-all">
              <span className="font-bold">Role:</span> {user?.role}
            </p>
          </div>
          <p className="text-gray-400 text-sm font-light mt-8">Chức năng cập nhật hồ sơ và upload avatar sẽ được triển khai ở Task 7.</p>
        </div>
      </div>
    </>
  );
};

export default Profile;
