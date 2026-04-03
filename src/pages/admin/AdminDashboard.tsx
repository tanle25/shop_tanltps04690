import { 
  Users, 
  ShoppingBag, 
  FileText, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  Clock,
  MoreVertical
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { formatCurrency, cn } from '../../lib/utils';

const data = [
  { name: 'T2', revenue: 4000, orders: 24 },
  { name: 'T3', revenue: 3000, orders: 18 },
  { name: 'T4', revenue: 2000, orders: 12 },
  { name: 'T5', revenue: 2780, orders: 20 },
  { name: 'T6', revenue: 1890, orders: 15 },
  { name: 'T7', revenue: 2390, orders: 22 },
  { name: 'CN', revenue: 3490, orders: 30 },
];

export default function AdminDashboard() {
  return (
    <div className="p-8 space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Tổng doanh thu" 
          value={formatCurrency(125000000)} 
          trend="+12.5%" 
          trendUp={true} 
          icon={<TrendingUp className="w-6 h-6" />} 
          color="bg-blue-500"
        />
        <StatCard 
          title="Đơn hàng" 
          value="456" 
          trend="+8.2%" 
          trendUp={true} 
          icon={<ShoppingBag className="w-6 h-6" />} 
          color="bg-emerald-500"
        />
        <StatCard 
          title="Khách hàng" 
          value="1,234" 
          trend="-2.4%" 
          trendUp={false} 
          icon={<Users className="w-6 h-6" />} 
          color="bg-amber-500"
        />
        <StatCard 
          title="Bài viết" 
          value="48" 
          trend="+4" 
          trendUp={true} 
          icon={<FileText className="w-6 h-6" />} 
          color="bg-purple-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-gray-900">Thống kê doanh thu</h3>
            <select className="bg-gray-100 border-none rounded-lg text-sm font-medium px-3 py-1.5 outline-none">
              <option>7 ngày qua</option>
              <option>30 ngày qua</option>
            </select>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Hoạt động gần đây</h3>
          <div className="space-y-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-gray-500" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    <span className="font-bold">Đơn hàng mới #12345</span> từ Nguyễn Văn A
                  </p>
                  <p className="text-xs text-gray-500 mt-1">2 phút trước</p>
                </div>
                <button className="text-gray-400 hover:text-gray-900">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 bg-gray-50 text-gray-600 font-bold rounded-xl hover:bg-gray-100 transition-colors">
            Xem tất cả hoạt động
          </button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, trend, trendUp, icon, color }: any) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex items-center space-x-4">
      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg", color)}>
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className="flex items-baseline space-x-2">
          <h4 className="text-2xl font-bold text-gray-900">{value}</h4>
          <span className={cn(
            "text-xs font-bold flex items-center",
            trendUp ? "text-emerald-500" : "text-red-500"
          )}>
            {trendUp ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}
            {trend}
          </span>
        </div>
      </div>
    </div>
  );
}
