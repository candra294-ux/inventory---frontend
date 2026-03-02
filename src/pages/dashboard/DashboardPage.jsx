import { useFetch } from '../../hooks/useFetch';
import dashboardService from '../../services/dashboard.service';
import StatCard from '../../components/dashboard/StatCard';
import Loader from '../../components/common/Loader';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend 
} from 'recharts';

const DashboardPage = () => {
  
  const { data: summary, loading: loadingStats } = useFetch(dashboardService.getStats);
  const { data: alerts, loading: loadingAlerts } = useFetch(dashboardService.getStockAlerts);
  const { data: chartData, loading: loadingChart } = useFetch(dashboardService.getTransactionChart);

  if (loadingStats || loadingAlerts || loadingChart) return <Loader />;

  const lowStockList = alerts?.data || [];
  const transactionStats = chartData?.data || [];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
     
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Ringkasan Dashboard</h1>
        <p className="text-sm text-gray-500">Pantau pergerakan stok dan inventaris secara real-time</p>
      </div>
      
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard 
          title="Total Barang" 
          value={summary?.data?.totalItems || 0} 
          icon="📦" 
          color="blue" 
        />
        <StatCard 
          title="Stok Menipis" 
          value={summary?.data?.lowStockItems || 0} 
          icon="⚠️" 
          color="red" 
        />
        <StatCard 
          title="Transaksi Hari Ini" 
          value={summary?.data?.transactionsToday || 0} 
          icon="🔄" 
          color="green" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-800">Tren Transaksi (7 Hari Terakhir)</h2>
            <div className="flex gap-4 text-xs font-medium">
              <span className="flex items-center gap-1"><span className="w-3 h-3 bg-green-500 rounded-full"></span> Masuk</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 bg-red-500 rounded-full"></span> Keluar</span>
            </div>
          </div>
          
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={transactionStats}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fontSize: 12, fill: '#9ca3af'}} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fontSize: 12, fill: '#9ca3af'}} 
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="total_in" 
                  stroke="#10b981" 
                  strokeWidth={4} 
                  dot={{ r: 4, fill: '#10b981' }} 
                  activeDot={{ r: 6 }}
                  name="Masuk"
                />
                <Line 
                  type="monotone" 
                  dataKey="total_out" 
                  stroke="#ef4444" 
                  strokeWidth={4} 
                  dot={{ r: 4, fill: '#ef4444' }} 
                  activeDot={{ r: 6 }}
                  name="Keluar"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

       
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold mb-6 text-gray-800 flex items-center">
            <span className="mr-2 text-red-500">🔔</span> Stok Perlu Perhatian
          </h2>
          
          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
            {lowStockList.length > 0 ? (
              lowStockList.map(item => (
                <div key={item.id} className="flex justify-between items-center p-4 bg-red-50/50 rounded-xl border border-red-100 transition hover:bg-red-50">
                  <div>
                    <p className="font-bold text-gray-800 text-sm">{item.name}</p>
                    <p className="text-xs text-gray-500">Min: {item.minimum_stock} {item.unit_name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-red-600 font-black text-lg">{item.current_stock}</p>
                    <p className="text-[10px] text-red-400 font-bold uppercase">Sisa</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <div className="text-5xl mb-3">✅</div>
                <p className="text-gray-500 text-sm font-medium">Stok masih aman terkendali.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default DashboardPage;