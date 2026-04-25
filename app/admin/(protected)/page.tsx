import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { DashboardCharts } from './DashboardCharts';

export default async function AdminDashboard() {
  const [
    totalOrders, 
    activeProducts, 
    latestOrders,
    revenueAggregation,
    statusCounts
  ] = await Promise.all([
    prisma.order.count(),
    prisma.product.count({ where: { isActive: true } }),
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' }
    }),
    prisma.order.aggregate({
      _sum: { totalAmount: true },
      where: {
        status: {
          in: ['CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED']
        }
      }
    }),
    prisma.order.groupBy({
      by: ['status'],
      _count: {
        id: true,
      },
    })
  ]);

  const totalRevenue = revenueAggregation._sum.totalAmount || 0;

  // Prepare data for the BI chart
  const orderStats = statusCounts.map(item => ({
    name: item.status,
    value: item._count.id
  }));

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'DELIVERED': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'SHIPPED': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'PROCESSING': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'CONFIRMED': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'CANCELLED': return 'bg-red-100 text-red-800 border-red-200';
      case 'PENDING': default: return 'bg-amber-100 text-amber-800 border-amber-200';
    }
  };

  const getStatusName = (status: string) => {
    switch(status) {
      case 'DELIVERED': return 'Livré';
      case 'SHIPPED': return 'Expédié';
      case 'PROCESSING': return 'En préparation';
      case 'CONFIRMED': return 'Confirmé';
      case 'CANCELLED': return 'Annulé';
      case 'PENDING': default: return 'En attente';
    }
  };

  return (
    <div>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="font-serif text-3xl text-[#1A1A1A]">Tableau de bord BI</h1>
          <p className="text-sm text-[#6b6560] mt-1">Aperçu des performances de votre boutique</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl border border-[#E8E4DC] shadow-sm relative overflow-hidden group hover:border-[#B5873B]/30 transition-colors">
           <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
           </div>
           <p className="text-[11px] uppercase tracking-widest text-[#6b6560] font-bold mb-2">Chiffre d'affaires (Validé/Livré)</p>
           <p className="font-serif text-3xl text-[#1A1A1A]">{totalRevenue.toLocaleString('fr-MA', { minimumFractionDigits: 2 })} MAD</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-[#E8E4DC] shadow-sm relative overflow-hidden group hover:border-[#B5873B]/30 transition-colors">
           <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
           </div>
           <p className="text-[11px] uppercase tracking-widest text-[#6b6560] font-bold mb-2">Commandes Totales</p>
           <p className="font-serif text-3xl text-[#1A1A1A]">{totalOrders}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-[#E8E4DC] shadow-sm relative overflow-hidden group hover:border-[#B5873B]/30 transition-colors">
           <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>
           </div>
           <p className="text-[11px] uppercase tracking-widest text-[#6b6560] font-bold mb-2">Produits Actifs</p>
           <p className="font-serif text-3xl text-[#1A1A1A]">{activeProducts}</p>
        </div>
      </div>

      <div className="mb-8">
        <DashboardCharts data={orderStats} />
      </div>

      <div className="bg-white border border-[#E8E4DC] rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E8E4DC] flex justify-between items-center">
          <h2 className="font-serif text-xl">Dernières commandes</h2>
          <Link href="/admin/orders" className="text-xs font-medium text-[#B5873B] hover:underline">Voir tout</Link>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-[10px] uppercase tracking-widest text-[#6b6560] bg-[#FAFAF8]">
              <tr>
                <th className="px-6 py-4 font-bold">ID Commande</th>
                <th className="px-6 py-4 font-bold">Client</th>
                <th className="px-6 py-4 font-bold">Date</th>
                <th className="px-6 py-4 font-bold">Montant</th>
                <th className="px-6 py-4 font-bold">Statut</th>
              </tr>
            </thead>
            <tbody>
              {latestOrders.map((order) => (
                <tr key={order.id} className="border-b border-[#E8E4DC] last:border-0 hover:bg-[#FAFAF8] transition-colors">
                  <td className="px-6 py-4 font-medium text-[#1A1A1A]">
                    <Link href={`/admin/orders/${order.id}`} className="hover:text-[#B5873B]">
                      #{order.id.slice(-6).toUpperCase()}
                    </Link>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-[#1A1A1A]">{order.clientName}</div>
                    <div className="text-xs text-[#6b6560]">{order.clientCity}</div>
                  </td>
                  <td className="px-6 py-4">{new Date(order.createdAt).toLocaleDateString('fr-MA')}</td>
                  <td className="px-6 py-4 font-medium text-[#B5873B]">{order.totalAmount.toLocaleString('fr-MA')} MAD</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider inline-block border ${getStatusColor(order.status)}`}>
                      {getStatusName(order.status).toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
              {latestOrders.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-[#6b6560] italic">Aucune commande pour le moment</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

